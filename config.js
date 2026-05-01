/**
 * @typedef {import('renovate/dist/config/types').AllConfig} AllConfig
 */

/** @type {AllConfig} */
let config = {
	onboarding: false,

	branchConcurrentLimit: 100,
	prConcurrentLimit: 100,
	prHourlyLimit: 1000,

	privateKeyPath: './renovate-private-key.asc',
	allowedEnv: ['/.*/'],
	env: {
		'ANOTHER_NOT_SECRET': 'eyJ...',
	}
}

module.exports = config;
