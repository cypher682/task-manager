module.exports = {
  apps : [{
    name: "task-manager",
    script: "./src/server.js",
    instances: 1,
    autorestart: true,
    watch: false,
    env: {
      NODE_ENV: "production",
    }
  }]
};
