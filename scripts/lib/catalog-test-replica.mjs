import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import net from "node:net";
import { setTimeout as delay } from "node:timers/promises";
import mongoose from "mongoose";

export async function startReplica(directory, child, database) {
	const server = net.createServer();
	server.listen(0, "127.0.0.1");
	await once(server, "listening");
	const host = `127.0.0.1:${server.address().port}`;
	await new Promise(done => server.close(done));
	const uri = `mongodb://${host}/${database}?directConnection=true`;
	child.process = spawn("mongod", [
		"--dbpath",
		directory,
		"--port",
		host.split(":")[1],
		"--bind_ip",
		"127.0.0.1",
		"--wiredTigerCacheSizeGB",
		"0.25",
		"--replSet",
		"catalogTest"
	], { stdio: "ignore" });
	await once(child.process, "spawn");
	const client = new mongoose.mongo.MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
	try {
		const admin = client.db("admin");
		await admin.command({
			replSetInitiate: {
				_id: "catalogTest",
				members: [
					{ _id: 0, host }
				]
			}
		});
		const limit = Date.now() + 30000;
		while (!(await admin.command({ hello: 1 })).isWritablePrimary) {
			assert.ok(Date.now() < limit);
			await delay(100);
		}
	}
	finally {
		await client.close();
	}
	await mongoose.connect(uri, { autoCreate: false, autoIndex: false });
	assert.equal(mongoose.connection.name, database);
	assert.equal(await mongoose.connection.db.listCollections().hasNext(), false);
	return uri;
}
