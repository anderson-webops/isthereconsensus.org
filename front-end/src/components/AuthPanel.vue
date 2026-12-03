<script setup lang="ts">
import { computed, ref } from "vue";
import { useRuntimeConfig } from "#app";
import { NuxtLink } from "#components";
import CaptchaWidget from "~/components/CaptchaWidget.vue";
import { useAuth } from "~/composables/useAuth";

const props = withDefaults(
	defineProps<{
		title?: string;
		hint?: string;
		variant?: "card" | "inline";
	}>(),
	{
		title: "Account access",
		hint: "",
		variant: "card"
	}
);

const config = useRuntimeConfig();
const captchaRequired = computed(() => !!config.public.captchaSiteKey);

const {
	currentAccount,
	isLoggedIn,
	role,
	ready,
	login,
	register,
	confirmRegistration,
	logout,
	changeEmail,
	confirmEmailChange,
	changePassword
} = useAuth();

const mode = ref<"login" | "register">("login");
const loginEmail = ref("");
const loginPassword = ref("");
const rememberMe = ref(true);

const registerName = ref("");
const registerEmail = ref("");
const registerPassword = ref("");
const registerCaptcha = ref("");
const acceptedTerms = ref(false);
const registerRequestId = ref("");
const registerCode = ref("");

const emailUpdate = ref("");
const emailCurrentPassword = ref("");
const emailRequestId = ref("");
const emailCode = ref("");
const currentPassword = ref("");
const newPassword = ref("");

const authError = ref("");
const authSuccess = ref("");
const accountMessage = ref("");
const accountError = ref("");
const busy = ref(false);

const accountName = computed(() => currentAccount.value?.name || "Account");
const accountRole = computed(() => (role.value === "admin"
	? "Admin"
	: "Member"));

async function handleLogin() {
	authError.value = "";
	authSuccess.value = "";
	busy.value = true;
	try {
		await login({
			email: loginEmail.value.trim(),
			password: loginPassword.value,
			remember: rememberMe.value
		});
		authSuccess.value = "Signed in.";
		loginPassword.value = "";
	}
	catch {
		authError.value = "Unable to sign in. Check your credentials and try again.";
	}
	finally {
		busy.value = false;
	}
}

async function handleRegister() {
	authError.value = "";
	authSuccess.value = "";
	if (!acceptedTerms.value) {
		authError.value = "You must agree to the Terms of Service before creating an account.";
		return;
	}
	if (captchaRequired.value && !registerCaptcha.value) {
		authError.value = "Please complete the captcha.";
		return;
	}
	busy.value = true;
	try {
		const pending = await register({
			name: registerName.value.trim(),
			email: registerEmail.value.trim(),
			password: registerPassword.value,
			captchaToken: registerCaptcha.value,
			acceptTerms: acceptedTerms.value
		});
		registerRequestId.value = pending.requestId;
		authSuccess.value = "Check your email for a verification code.";
		registerPassword.value = "";
		acceptedTerms.value = false;
	}
	catch {
		authError.value = "Unable to create an account. Please try again.";
	}
	finally {
		busy.value = false;
	}
}

async function handleConfirmRegistration() {
	authError.value = "";
	busy.value = true;
	try {
		await confirmRegistration(registerRequestId.value, registerCode.value.trim());
		authSuccess.value = "Account created.";
		registerRequestId.value = "";
		registerCode.value = "";
		acceptedTerms.value = false;
	}
	catch {
		authError.value = "Unable to verify that code. Check it and try again.";
	}
	finally {
		busy.value = false;
	}
}

function restartRegistrationVerification() {
	registerRequestId.value = "";
	registerCode.value = "";
	authError.value = "";
	authSuccess.value = "";
}

async function handleLogout() {
	accountMessage.value = "";
	accountError.value = "";
	busy.value = true;
	try {
		await logout();
		accountMessage.value = "Signed out.";
	}
	catch {
		accountError.value = "Unable to sign out right now.";
	}
	finally {
		busy.value = false;
	}
}

async function handleChangeEmail() {
	accountMessage.value = "";
	accountError.value = "";
	busy.value = true;
	try {
		const pending = await changeEmail({
			email: emailUpdate.value.trim(),
			currentPassword: emailCurrentPassword.value
		});
		emailRequestId.value = pending.requestId;
		accountMessage.value = "Check the new address for a verification code.";
		emailCurrentPassword.value = "";
	}
	catch {
		accountError.value = "Unable to update email right now.";
	}
	finally {
		busy.value = false;
	}
}

async function handleConfirmEmailChange() {
	accountMessage.value = "";
	accountError.value = "";
	busy.value = true;
	try {
		await confirmEmailChange(emailRequestId.value, emailCode.value.trim());
		accountMessage.value = "Email updated.";
		emailRequestId.value = "";
		emailCode.value = "";
		emailUpdate.value = "";
	}
	catch {
		accountError.value = "Unable to verify that code. Check it and try again.";
	}
	finally {
		busy.value = false;
	}
}

function restartEmailVerification() {
	emailRequestId.value = "";
	emailCode.value = "";
	accountError.value = "";
	accountMessage.value = "";
}

async function handleChangePassword() {
	accountMessage.value = "";
	accountError.value = "";
	busy.value = true;
	try {
		await changePassword({
			currentPassword: currentPassword.value,
			newPassword: newPassword.value
		});
		accountMessage.value = "Password updated.";
		currentPassword.value = "";
		newPassword.value = "";
	}
	catch {
		accountError.value = "Unable to update password right now.";
	}
	finally {
		busy.value = false;
	}
}
</script>

<template>
	<section class="auth-panel" :class="{ 'auth-panel--inline': props.variant === 'inline' }">
		<header class="auth-panel__header">
			<div>
				<h2>{{ props.title }}</h2>
				<p v-if="props.hint">
					{{ props.hint }}
				</p>
			</div>
		</header>

		<div v-if="!ready" class="muted">
			Checking your session...
		</div>

		<div v-else-if="isLoggedIn" class="account-state">
			<div class="account-state__summary">
				<div>
					<p class="account-state__name">
						{{ accountName }}
					</p>
					<p class="muted">
						{{ currentAccount?.email }} · {{ accountRole }}
					</p>
				</div>
				<button class="button button--ghost" type="button" :disabled="busy" @click="handleLogout">
					Sign out
				</button>
			</div>

			<section class="account-details" aria-labelledby="account-settings-title">
				<div class="account-details__summary">
					<div>
						<h3 id="account-settings-title">
							Account settings
						</h3>
						<p>Update your sign-in email or password.</p>
					</div>
				</div>
				<div class="account-details__body">
					<form v-if="!emailRequestId" class="account-form setting-card" @submit.prevent="handleChangeEmail">
						<div class="setting-card__intro">
							<h3>Email</h3>
							<p>Change the address used for sign-in and account notices.</p>
						</div>
						<input :value="currentAccount?.email" type="email" autocomplete="username" readonly hidden>
						<div class="setting-card__fields setting-card__fields--password">
							<div class="field-stack">
								<label class="field-label" for="email-update">New email</label>
								<input
									id="email-update"
									v-model="emailUpdate"
									type="email"
									autocomplete="email"
									maxlength="254"
									placeholder="you@email.com"
									required
								>
							</div>
							<div class="field-stack">
								<label class="field-label" for="email-current-password">Current password</label>
								<input
									id="email-current-password"
									v-model="emailCurrentPassword"
									type="password"
									autocomplete="current-password"
									maxlength="1024"
									required
								>
							</div>
							<div class="setting-card__actions">
								<button
									class="button button--primary"
									type="submit"
									:disabled="busy || !emailUpdate || !emailCurrentPassword"
								>
									Save email
								</button>
							</div>
						</div>
					</form>
					<form v-else class="account-form setting-card" @submit.prevent="handleConfirmEmailChange">
						<label class="field-label" for="email-verification-code">Email verification code</label>
						<input
							id="email-verification-code"
							v-model="emailCode"
							autocomplete="one-time-code"
							maxlength="32"
							required
						/>
						<button class="button button--primary" type="submit" :disabled="busy || !emailCode">
							Verify email
						</button>
						<button
							class="button button--ghost"
							type="button"
							:disabled="busy"
							@click="restartEmailVerification"
						>
							Request a new code
						</button>
					</form>

					<form class="account-form setting-card" @submit.prevent="handleChangePassword">
						<input :value="currentAccount?.email" type="email" autocomplete="username" readonly hidden>
						<div class="setting-card__intro">
							<h3>Password</h3>
							<p>Use your current password before setting a new one.</p>
						</div>
						<div class="setting-card__fields setting-card__fields--password">
							<div class="field-stack">
								<label class="field-label" for="current-password">Current password</label>
								<input
									id="current-password"
									v-model="currentPassword"
									type="password"
									autocomplete="current-password"
									maxlength="1024"
									required
								>
							</div>
							<div class="field-stack">
								<label class="field-label" for="new-password">New password</label>
								<input
									id="new-password"
									v-model="newPassword"
									type="password"
									autocomplete="new-password"
									:minlength="role === 'admin' ? 16 : 12"
									maxlength="256"
									required
								>
							</div>
						</div>
						<div class="setting-card__actions">
							<button class="button button--primary" type="submit" :disabled="busy || !newPassword">
								Update password
							</button>
						</div>
					</form>
				</div>
			</section>

			<p v-if="accountMessage" class="success">
				{{ accountMessage }}
			</p>
			<p v-if="accountError" class="error">
				{{ accountError }}
			</p>
		</div>

		<div v-else class="auth-state">
			<div class="auth-tabs">
				<button class="tab" :class="{ active: mode === 'login' }" type="button" @click="mode = 'login'">
					Log in
				</button>
				<button class="tab" :class="{ active: mode === 'register' }" type="button" @click="mode = 'register'">
					Create account
				</button>
			</div>

			<form v-if="mode === 'login'" class="auth-form" @submit.prevent="handleLogin">
				<label class="field-label" for="login-email">Email</label>
				<input
					id="login-email"
					v-model="loginEmail"
					type="email"
					autocomplete="email"
					maxlength="254"
					required
				>
				<label class="field-label" for="login-password">Password</label>
				<input
					id="login-password"
					v-model="loginPassword"
					type="password"
					autocomplete="current-password"
					maxlength="1024"
					required
				>
				<label class="checkbox">
					<input v-model="rememberMe" type="checkbox">
					<span>Remember me</span>
				</label>
				<button class="button button--primary" type="submit" :disabled="busy">
					Log in
				</button>
			</form>

			<form v-else-if="!registerRequestId" class="auth-form" @submit.prevent="handleRegister">
				<label class="field-label" for="register-name">Name</label>
				<input
					id="register-name"
					v-model="registerName"
					type="text"
					autocomplete="name"
					minlength="2"
					maxlength="80"
					required
				>
				<label class="field-label" for="register-email">Email</label>
				<input
					id="register-email"
					v-model="registerEmail"
					type="email"
					autocomplete="email"
					maxlength="254"
					required
				>
				<label class="field-label" for="register-password">Password</label>
				<input
					id="register-password"
					v-model="registerPassword"
					type="password"
					autocomplete="new-password"
					minlength="12"
					maxlength="256"
					required
				>
				<CaptchaWidget v-model="registerCaptcha" />
				<label class="checkbox checkbox--legal">
					<input v-model="acceptedTerms" type="checkbox">
					<span>
						I confirm I am at least 13 and agree to the
						<NuxtLink to="/terms">Terms of Service</NuxtLink>.
					</span>
				</label>
				<p class="muted">
					Read the <NuxtLink to="/privacy">Privacy Policy</NuxtLink> to learn how account data, secure
					sessions, captcha checks, and public posting work on this site.
				</p>
				<button class="button button--primary" type="submit" :disabled="busy">
					Create account
				</button>
				<p class="muted">
					Admin accounts are managed separately.
				</p>
			</form>
			<form v-else class="auth-form" @submit.prevent="handleConfirmRegistration">
				<label class="field-label" for="register-verification-code">Email verification code</label>
				<input
					id="register-verification-code"
					v-model="registerCode"
					autocomplete="one-time-code"
					maxlength="32"
					required
				/>
				<button class="button button--primary" type="submit" :disabled="busy || !registerCode">
					Verify email
				</button>
				<button
					class="button button--ghost"
					type="button"
					:disabled="busy"
					@click="restartRegistrationVerification"
				>
					Request a new code
				</button>
			</form>

			<p v-if="authSuccess" class="success">
				{{ authSuccess }}
			</p>
			<p v-if="authError" class="error">
				{{ authError }}
			</p>
		</div>
	</section>
</template>

<style scoped>
.auth-panel,
.tab {
	background: var(--consensus-surface);
	border: 1px solid var(--consensus-soft-line);
	border-radius: 20px;
}

.auth-panel {
	padding: 20px;
	display: grid;
	gap: 16px;
}

.auth-panel--inline {
	padding: 0;
	border: 0;
	border-radius: 0;
	background: transparent;
}

.auth-panel__header h2,
.account-state__name {
	margin: 0;
	font-family: "Fraunces", serif;
}

.auth-panel__header p,
.muted,
.checkbox,
.error,
.success {
	margin: 0;
	color: var(--consensus-muted);
	line-height: 1.6;
}

.account-state,
.auth-state,
.auth-form,
.account-details__body,
.account-form,
.field-stack {
	display: grid;
	gap: 12px;
}

.account-state__summary {
	padding: 2px 0 16px;
	display: flex;
	justify-content: space-between;
	gap: 16px;
	flex-wrap: wrap;
	align-items: start;
	border-bottom: 1px solid var(--consensus-soft-line);
}

.account-state__name {
	font-size: 1.1rem;
}

.account-details {
	margin-top: 0;
	padding: 0;
	border: 0;
	border-radius: 0;
	overflow: visible;
	background: transparent;
	display: grid;
	gap: 0;
	max-width: 900px;
}

.account-details__summary {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 14px;
	padding: 0 0 14px;
	border-bottom: 1px solid var(--consensus-soft-line);
	background: transparent;
}

.account-details__summary h3 {
	margin: 0;
	font-family: "Fraunces", serif;
	font-size: 1.08rem;
	line-height: 1.2;
}

.account-details__summary p {
	margin: 4px 0 0;
	color: var(--consensus-muted);
	font-size: 0.95rem;
	line-height: 1.45;
}

.account-details__body {
	grid-template-columns: 1fr;
	align-items: start;
	gap: 0;
	width: 100%;
	max-width: 860px;
	padding: 0;
	border: 0;
	border-radius: 0;
	overflow: visible;
	background: transparent;
}

.setting-card {
	width: 100%;
	display: grid;
	grid-template-columns: minmax(180px, 220px) minmax(0, 520px);
	align-content: start;
	align-items: start;
	column-gap: 24px;
	row-gap: 12px;
	min-width: 0;
	max-width: none;
	padding: 16px 0;
	border-top: 1px solid var(--consensus-soft-line);
	background: transparent;
}

.setting-card:first-child {
	border-top: 0;
}

.setting-card__intro {
	display: grid;
	align-content: start;
	gap: 4px;
}

.setting-card__intro h3 {
	font-family: "Fraunces", serif;
	font-size: 1rem;
	line-height: 1.2;
	margin: 0;
}

.setting-card__intro p {
	margin: 0;
	color: var(--consensus-muted);
	font-size: 0.95rem;
	line-height: 1.45;
	overflow-wrap: normal;
	hyphens: none;
}

.field-stack {
	gap: 6px;
	max-width: none;
}

.setting-card__fields {
	display: grid;
	gap: 12px;
	align-items: end;
}

.setting-card__fields--inline {
	grid-template-columns: minmax(0, 320px) auto;
	align-items: end;
}

.setting-card__fields--password {
	grid-template-columns: minmax(0, 320px);
	align-items: start;
	max-width: 320px;
}

.account-form input {
	box-sizing: border-box;
	width: 100%;
	height: 42px;
	max-width: 100%;
	min-height: 42px;
	padding: 0 13px;
	border-radius: 10px;
	font-size: 0.96rem;
	line-height: 1.2;
}

.setting-card__actions {
	display: flex;
	justify-content: flex-start;
	align-items: center;
}

.setting-card__fields + .setting-card__actions {
	grid-column: 2;
	margin-top: -2px;
}

.account-form .button {
	justify-self: start;
	width: fit-content;
	height: 42px;
	min-width: 0;
	max-width: 100%;
	min-height: 42px;
	padding: 0 16px;
	border-radius: 10px;
	font-size: 0.95rem;
	line-height: 1.2;
	white-space: nowrap;
}

.account-form .button--primary {
	background: var(--consensus-ember);
	border-color: var(--consensus-ember);
	color: var(--consensus-on-accent);
}

.account-form .button:disabled {
	opacity: 0.48;
	cursor: not-allowed;
	transform: none;
}

.auth-form .button {
	justify-self: start;
	width: auto;
	min-width: 132px;
}

.auth-tabs {
	display: flex;
	gap: 8px;
	flex-wrap: wrap;
}

.tab {
	padding: 10px 16px;
	cursor: pointer;
	font-weight: 600;
}

.tab.active {
	background: var(--consensus-soft-accent);
	border-color: rgba(211, 107, 56, 0.3);
}

.field-label {
	font-size: 0.82rem;
	font-weight: 600;
	text-transform: uppercase;
	letter-spacing: 0.08em;
	color: var(--consensus-muted);
}

input {
	padding: 12px 14px;
	border-radius: 14px;
	border: 1px solid var(--consensus-line);
	background: var(--consensus-field-surface);
}

.checkbox {
	display: flex;
	gap: 8px;
	align-items: center;
}

.checkbox--legal {
	align-items: start;
}

.checkbox--legal a {
	color: var(--consensus-link);
}

.muted a {
	color: var(--consensus-link);
}

.button {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	padding: 12px 18px;
	border-radius: 999px;
	border: 1px solid var(--consensus-line);
	font-weight: 600;
	cursor: pointer;
}

.button--primary {
	background: var(--consensus-ember);
	border-color: var(--consensus-ember);
	color: var(--consensus-on-accent);
}

.button--ghost {
	background: transparent;
}

.error {
	color: #b83d2e;
	font-weight: 600;
}

.success {
	color: #2f6b4e;
	font-weight: 600;
}

@media (max-width: 760px) {
	.account-details__body {
		grid-template-columns: 1fr;
		padding-inline: 0;
	}

	.setting-card {
		grid-template-columns: 1fr;
	}

	.setting-card__fields--inline,
	.setting-card__fields--password {
		grid-template-columns: 1fr;
	}

	.setting-card__fields + .setting-card__actions {
		grid-column: auto;
		margin-top: 0;
	}

	.setting-card__actions {
		justify-content: stretch;
	}

	.account-form .button {
		width: 100%;
		max-width: none;
	}

	.auth-form .button {
		width: 100%;
	}
}

@media (min-width: 761px) and (max-width: 980px) {
	.setting-card {
		grid-template-columns: minmax(150px, 190px) minmax(0, 1fr);
	}

	.setting-card__fields--inline {
		grid-template-columns: minmax(0, 1fr);
	}

	.setting-card__actions {
		justify-content: stretch;
	}

	.account-form .button {
		width: 100%;
	}
}
</style>
