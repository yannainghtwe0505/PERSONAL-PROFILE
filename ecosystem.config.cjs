// pm2 process for the portfolio. Nginx sends mangbyte.com/portfolio/* here (see the MangByte home repo, deploy/nginx).
module.exports = {
  apps: [
    {
      name: "portfolio",
      cwd: __dirname,
      script: "node_modules/next/dist/bin/next",
      args: "start --port 3004",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
      env_production: { NODE_ENV: "production", PORT: 3004 },
    },
  ],
};
