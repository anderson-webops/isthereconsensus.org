import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { spawn, spawnSync } from "node:child_process";
import { chmod, cp, lstat, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { createRequire } from "node:module";
import { snapshotRetainedDatabase } from "./lib/retained-database-snapshot.mjs";

const root = process.cwd();
const sourceArtifact = path.resolve(process.argv[2] || path.join(root, ".runtime-artifact"));
const verifier = path.join(root, "scripts/verify-runtime-artifact.mjs");

if (process.env.RUNTIME_ARTIFACT_REQUIRE_DATABASE === "true" && !process.env.RUNTIME_ARTIFACT_MONGO_URI) {
	throw new Error("Release runtime acceptance requires an isolated synthetic MongoDB fixture.");
}

function cleanEnvironment(overrides = {}) {
	return {
		HOME: process.env.HOME || "",
		LANG: "C.UTF-8",
		PATH: process.env.PATH || "",
		...overrides
	};
}

function runSync(label, command, args, options = {}) {
	const result = spawnSync(command, args, {
		encoding: "utf8",
		maxBuffer: 20 * 1024 * 1024,
		...options
	});
	if (result.error) throw result.error;
	return { ...result, output: `${result.stdout || ""}${result.stderr || ""}`, label };
}

async function ephemeralPort() {
	return new Promise((resolve, reject) => {
		const server = net.createServer();
		server.unref();
		server.once("error", reject);
		server.listen(0, "127.0.0.1", () => {
			const address = server.address();
			const port = typeof address === "object" && address ? address.port : 0;
			server.close(() => port ? resolve(port) : reject(new Error("Could not allocate a loopback port.")));
		});
	});
}

function startService(entrypoint, cwd, env) {
	const child = spawn(process.execPath, [entrypoint], {
		cwd,
		detached: process.platform !== "win32",
		env,
		stdio: ["ignore", "pipe", "pipe"]
	});
	let output = "";
	for (const stream of [child.stdout, child.stderr]) {
		stream.on("data", data => {
			output += data.toString();
			if (output.length > 100_000) output = output.slice(-100_000);
		});
	}
	return { child, output: () => output };
}

function running(child) {
	return child.exitCode === null && child.signalCode === null;
}

async function waitForExit(child, timeoutMs) {
	if (!running(child)) return true;
	return new Promise(resolve => {
		const timer = setTimeout(() => {
			child.off("exit", onExit);
			resolve(false);
		}, timeoutMs);
		const onExit = () => {
			clearTimeout(timer);
			resolve(true);
		};
		child.once("exit", onExit);
	});
}

async function stopService(service) {
	if (!running(service.child) || !service.child.pid) return;
	const target = process.platform === "win32" ? service.child.pid : -service.child.pid;
	process.kill(target, "SIGTERM");
	if (await waitForExit(service.child, 10_000)) return;
	process.kill(target, "SIGKILL");
	await waitForExit(service.child, 2_000);
}

async function waitForResponse(service, url, expectedStatus = 200, timeoutMs = 45_000) {
	const started = Date.now();
	let lastError;
	while (Date.now() - started < timeoutMs) {
		if (!running(service.child)) {
			throw new Error(`Service exited before ${url} became ready.\n${service.output()}`);
		}
		try {
			const response = await fetch(url, { signal: AbortSignal.timeout(4_000) });
			if (response.status === expectedStatus) return response;
			lastError = new Error(`${url} returned ${response.status}; expected ${expectedStatus}.`);
		}
		catch (error) {
			lastError = error;
		}
		await new Promise(resolve => setTimeout(resolve, 250));
	}
	throw new Error(`${lastError instanceof Error ? lastError.message : `Timed out waiting for ${url}`}\n${service.output()}`);
}

async function assertProbe(baseUrl, route) {
	const getResponse = await fetch(`${baseUrl}${route}`, { signal: AbortSignal.timeout(5_000) });
	assert.equal(getResponse.status, 200);
	assert.equal(getResponse.headers.get("cache-control"), "no-store");
	assert.equal(getResponse.headers.get("set-cookie"), null);
	assert.deepEqual(await getResponse.json(), { ok: true });

	const headResponse = await fetch(`${baseUrl}${route}`, {
		method: "HEAD",
		signal: AbortSignal.timeout(5_000)
	});
	assert.equal(headResponse.status, 200);
	assert.equal(headResponse.headers.get("cache-control"), "no-store");
	assert.equal(headResponse.headers.get("set-cookie"), null);
	assert.equal(await headResponse.text(), "");
}

async function assertReleaseIdentity(baseUrl, expectedIdentity) {
	assert.deepEqual(Object.keys(expectedIdentity).sort(), ["ok", "service", "runtime", "buildId", "commit", "ref", "siteUrl"].sort());
	for (const method of ["GET", "HEAD"]) {
		const redirect = await fetch(`${baseUrl}/release.json?commit=untrusted&ref=untrusted`, {
			method,
			redirect: "manual",
			signal: AbortSignal.timeout(5_000)
		});
		assert.equal(redirect.status, 307);
		assert.equal(redirect.headers.get("cache-control"), "no-store");
		assert.equal(redirect.headers.get("set-cookie"), null);
		const destination = new URL(redirect.headers.get("location"), baseUrl);
		assert.equal(destination.origin, baseUrl);
		assert.equal(destination.pathname, "/deployment.json");
		const response = await fetch(destination, { method, signal: AbortSignal.timeout(5_000) });
		assert.equal(response.status, 200);
		assert.match(response.headers.get("content-type"), /application\/json/u);
		assert.equal(response.headers.get("cache-control"), "no-store");
		assert.equal(response.headers.get("set-cookie"), null);
		if (method === "GET") assert.deepEqual(await response.json(), expectedIdentity);
		else {
			assert.equal(await redirect.text(), "");
			assert.equal(await response.text(), "");
		}
	}
}

const acceptanceRoot = await mkdtemp(path.join(os.tmpdir(), "isthereconsensus-runtime-acceptance-"));
const artifactRoot = path.join(acceptanceRoot, "artifact");
const emptyEnvironment = path.join(acceptanceRoot, "empty.env");

try {
	await cp(sourceArtifact, artifactRoot, { recursive: true });
	await writeFile(emptyEnvironment, "");
	const manifest = JSON.parse(await readFile(path.join(artifactRoot, ".runtime-manifest.json"), "utf8"));

	const verification = runSync("artifact verification", process.execPath, [verifier, artifactRoot], {
		cwd: acceptanceRoot,
		env: cleanEnvironment({ RUNTIME_ARTIFACT_EXPECT_COMMIT: manifest.source.commit })
	});
	assert.equal(verification.status, 0, verification.output);
	if (
		manifest.target?.platform === "linux" &&
		manifest.target?.architecture === "arm64" &&
		manifest.target?.libc === "glibc"
	) {
		const bindingPath = "back-end/node_modules/argon2/prebuilds/linux-arm64/argon2.armv8.glibc.node";
		const binding = path.join(artifactRoot, bindingPath);
		const original = await readFile(binding);
		const wrongArchitecture = Buffer.from(original);
		wrongArchitecture.writeUInt16LE(62, 18);
		const wrongHash = createHash("sha256").update(wrongArchitecture).digest("hex");
		const wrongManifest = {
			...manifest,
			files: manifest.files.map((entry) => (entry.path === bindingPath ? { ...entry, hash: wrongHash } : entry)),
			nativeBindings: manifest.nativeBindings.map((entry) =>
				entry.path === bindingPath ? { ...entry, hash: wrongHash } : entry
			)
		};
		await writeFile(binding, wrongArchitecture);
		await writeFile(path.join(artifactRoot, ".runtime-manifest.json"), JSON.stringify(wrongManifest));
		const nativeRejected = runSync(
			"wrong native architecture regression",
			process.execPath,
			[verifier, artifactRoot],
			{
				cwd: acceptanceRoot,
				env: cleanEnvironment({ RUNTIME_ARTIFACT_EXPECT_TARGET: "linux-arm64-glibc" })
			}
		);
		assert.notEqual(nativeRejected.status, 0);
		assert.match(nativeRejected.output, /Native runtime entry is not Linux ARM64 ELF.*argon2/u);
		await writeFile(binding, original);
		await writeFile(path.join(artifactRoot, ".runtime-manifest.json"), JSON.stringify(manifest));
		const argon2Exercise = runSync(
			"packaged password hashing",
			process.execPath,
			[
				"--input-type=module",
				"-e",
				"import argon2 from 'argon2'; const value = 'synthetic-artifact-password'; const hash = await argon2.hash(value); if (!(await argon2.verify(hash, value))) process.exit(1);"
			],
			{
				cwd: path.join(artifactRoot, "back-end"),
				env: cleanEnvironment({ NODE_ENV: "production" }),
				timeout: 15_000
			}
		);
		assert.equal(argon2Exercise.status, 0, argon2Exercise.output);
	}

	const backendFailClosed = runSync(
		"backend fail-closed startup",
		process.execPath,
		[path.join(artifactRoot, "back-end/dist/server.js")],
		{
			cwd: artifactRoot,
			env: cleanEnvironment({
				DOTENV_CONFIG_PATH: emptyEnvironment,
				NODE_ENV: "production"
			}),
			timeout: 15_000
		}
	);
	assert.notEqual(backendFailClosed.status, 0);
	assert.doesNotMatch(backendFailClosed.output, /ERR_MODULE_NOT_FOUND/u);
	assert.match(backendFailClosed.output, /Server startup failed: Error/u);

	const seedFailClosed = runSync(
		"seed fail-closed startup",
		process.execPath,
		[path.join(artifactRoot, "back-end/dist/scripts/seedContent.js")],
		{
			cwd: artifactRoot,
			env: cleanEnvironment({
				DOTENV_CONFIG_PATH: emptyEnvironment,
				NODE_ENV: "production"
			}),
			timeout: 15_000
		}
	);
	assert.notEqual(seedFailClosed.status, 0);
	assert.doesNotMatch(seedFailClosed.output, /ERR_MODULE_NOT_FOUND/u);
	assert.match(seedFailClosed.output, /Seed content failed: Error/u);

	const monitorFailClosed = runSync(
		"source-integrity monitor fail-closed startup",
		process.execPath,
		[path.join(artifactRoot, "back-end/dist/scripts/monitorSourceIntegrity.js")],
		{
			cwd: artifactRoot,
			env: cleanEnvironment({ DOTENV_CONFIG_PATH: emptyEnvironment, NODE_ENV: "production" }),
			timeout: 15_000
		}
	);
	assert.notEqual(monitorFailClosed.status, 0);
	assert.doesNotMatch(monitorFailClosed.output, /ERR_MODULE_NOT_FOUND/u);
	assert.match(monitorFailClosed.output, /Source integrity monitor failed: Error/u);

	const webPort = await ephemeralPort();
	const webBaseUrl = `http://127.0.0.1:${webPort}`;
	const web = startService(
		path.join(artifactRoot, "front-end/.output/server/index.mjs"),
		artifactRoot,
		cleanEnvironment({
			HOST: "127.0.0.1",
			NITRO_HOST: "127.0.0.1",
			NITRO_PORT: String(webPort),
			NODE_ENV: "production",
			PORT: String(webPort)
		})
	);
	try {
		const homepage = await waitForResponse(web, `${webBaseUrl}/`);
		assert.match(await homepage.text(), /Is There Consensus/u);
		await assertProbe(webBaseUrl, "/healthz");
		await assertProbe(webBaseUrl, "/readyz");
		await assertReleaseIdentity(webBaseUrl, JSON.parse(await readFile(path.join(artifactRoot, "front-end/.output/public/deployment.json"), "utf8")));
	}
	finally {
		await stopService(web);
	}
	assert.equal(web.child.exitCode, 0, `Web service did not shut down cleanly.\n${web.output()}`);

	const mongoUri = process.env.RUNTIME_ARTIFACT_MONGO_URI;
	if (mongoUri) {
		const seed = runSync(
			"seed entrypoint",
			process.execPath,
			[path.join(artifactRoot, "back-end/dist/scripts/seedContent.js")],
			{
				cwd: artifactRoot,
				env: cleanEnvironment({
					DOTENV_CONFIG_PATH: emptyEnvironment,
					MONGODB_URI: mongoUri,
					NODE_ENV: "production",
					SEED_CONTENT_MODE: "insert"
				}),
				timeout: 180_000
			}
		);
		assert.equal(seed.status, 0, seed.output);
		assert.doesNotMatch(seed.output, /ERR_MODULE_NOT_FOUND/u);

		const packagedMongoose = createRequire(path.join(artifactRoot, "back-end/package.json"))("mongoose");
		const inspector = new packagedMongoose.mongo.MongoClient(mongoUri);
		try {
			await inspector.connect();
			for (const collection of ["accountemailchallenges", "accountemailissuebudgets"]) {
				const indexes = await inspector.db().collection(collection).indexes();
				assert.ok(indexes.some(index => index.key.expiresAt === 1 && index.expireAfterSeconds === 0),
					`Explicit initialization must provision the ${collection} expiry index.`);
			}
			const snapshot = () => snapshotRetainedDatabase(inspector.db(), packagedMongoose.mongo.BSON.EJSON.serialize);
			const retainedState = await snapshot();
			const apiPort = await ephemeralPort();
			const apiBaseUrl = `http://127.0.0.1:${apiPort}`;
			const api = startService(
				path.join(artifactRoot, "back-end/dist/server.js"),
				artifactRoot,
				cleanEnvironment({
					ACCOUNT_MAIL_FROM: "consensus-fixture@example.invalid",
					CAPTCHA_SECRET: "artifact-captcha-secret-0000000000000000",
					DOTENV_CONFIG_PATH: emptyEnvironment,
					HOST: "127.0.0.1",
					MONGODB_URI: mongoUri,
					NODE_ENV: "production",
					PORT: String(apiPort),
					PUBLIC_CAPTCHA_SITEKEY: "artifact-public-key",
					PUBLIC_SITE_URL: "https://example.test",
					SESSION_SECRET: "artifact-session-secret-0000000000000000",
					TRUST_PROXY_IPS: "127.0.0.1,::1"
				})
			);
			try {
				await waitForResponse(api, `${apiBaseUrl}/readyz`);
				await assertProbe(apiBaseUrl, "/healthz");
				await assertProbe(apiBaseUrl, "/readyz");
				await new Promise(resolve => setTimeout(resolve, 1500));
				assert.deepEqual(await snapshot(), retainedState, "Unpacked production startup changed retained documents, schema or indexes.");
			}
			finally {
				await stopService(api);
			}
			assert.equal(api.child.exitCode, 0, `API service did not shut down cleanly.\n${api.output()}`);
			assert.deepEqual(await snapshot(), retainedState, "Unpacked production shutdown changed retained database state.");
		}
		finally {
			await inspector.close();
		}
	}
	else {
		process.stdout.write("Synthetic MongoDB URI not supplied; isolated dependency-ready API acceptance is deferred to CI.\n");
	}

	const setIdTarget = path.join(artifactRoot, "back-end/dist/server.js");
	const originalMode = (await lstat(setIdTarget)).mode & 0o777;
	await chmod(setIdTarget, originalMode | 0o4000);
	const setIdMode = runSync("set-ID mode regression", process.execPath, [verifier, artifactRoot], {
		cwd: acceptanceRoot,
		env: cleanEnvironment({ RUNTIME_ARTIFACT_EXPECT_COMMIT: manifest.source.commit })
	});
	assert.notEqual(setIdMode.status, 0);
	assert.match(setIdMode.output, /forbidden set-ID or sticky mode bits.*back-end\/dist\/server\.js/iu);
	await chmod(setIdTarget, originalMode);

	for (const requiredPath of [
		"back-end/dist/utils/approvedReaderPublication.js",
		"back-end/dist/models/schemas/SourcePublication.js",
		"back-end/dist/utils/ownerContentRelease.js",
		"back-end/dist/utils/editorialCompletionRelease.js",
		"back-end/dist/utils/editorialCompletionProposal.js",
		"back-end/dist/data/claim-editorial-completion.js",
		"back-end/dist/data/claim-editorial-completion-baselines.js",
		"back-end/dist/models/schemas/ContentRelease.js",
		"back-end/dist/data/claim-audit-refreshes-2026-10.js",
		"back-end/dist/data/claim-audit-legacy-baselines-2026-10.js",
		"back-end/dist/data/claim-expansion-reader.js"
	]) {
		const absolutePath = path.join(artifactRoot, requiredPath);
		const original = await readFile(absolutePath);
		const originalMode = (await lstat(absolutePath)).mode & 0o777;
		await rm(absolutePath);
		await writeFile(path.join(artifactRoot, ".runtime-manifest.json"), JSON.stringify({
			...manifest,
			files: manifest.requiredPaths.includes(requiredPath) ? manifest.files.filter(entry => entry.path !== requiredPath) : manifest.files
		}));
		const missingPublicationModule = runSync("independent publication module regression", process.execPath, [verifier, artifactRoot], {
			cwd: acceptanceRoot,
			env: cleanEnvironment({ RUNTIME_ARTIFACT_EXPECT_COMMIT: manifest.source.commit })
		});
		assert.notEqual(missingPublicationModule.status, 0);
		assert.ok(missingPublicationModule.output.includes(requiredPath), missingPublicationModule.output);
		await writeFile(absolutePath, original);
		await chmod(absolutePath, originalMode);
		await writeFile(path.join(artifactRoot, ".runtime-manifest.json"), JSON.stringify(manifest));
	}
	await rm(path.join(artifactRoot, "back-end/dist/utils/runtimeSecurity.js"));
	const missingModule = runSync("missing module regression", process.execPath, [verifier, artifactRoot], {
		cwd: acceptanceRoot,
		env: cleanEnvironment({ RUNTIME_ARTIFACT_EXPECT_COMMIT: manifest.source.commit })
	});
	assert.notEqual(missingModule.status, 0);
	assert.match(missingModule.output, /inventory or hash mismatch.*runtimeSecurity\.js/iu);

	process.stdout.write("Runtime artifact smoke passed in an isolated directory.\n");
}
finally {
	await rm(acceptanceRoot, { force: true, recursive: true });
}
