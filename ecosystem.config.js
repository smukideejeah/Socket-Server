module.exports = {
  apps: [{
    name: "newPm",
    script: "./build/index.js",
    instances: 1,
    exec_mode: "fork",
    node_args: "--max-old-space-size=4096 --expose-gc",
    max_memory_restart: "3500M",
    error_file: "./logs/err.log",
    out_file: "./logs/out.log",
    log_file: "./logs/combined.log",
    time: true,
    env: {
      NODE_ENV: "production"
    }
  }]
}