module.exports = {
	apps: [{
		name: 'strapi',
		script: 'npm',
		args: 'start',
		cwd: '/root/project_repos/photoportfolio-backend',
		env: {
			NODE_ENV: 'production',
			PORT: 1337
		},
		log_file: '~/.pm2/logs/strapi.log',
	}]

};
