module.exports = {
  apps: [
    {
      name: "Portail-MEF-3",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000",
      cwd: "C:\\Users\\user\\Documents\\Finance\\Maquettes\\portail_mef_3",
      instances: 1,
      exec_mode: "fork",
      env: {
        NODE_ENV: "production",
        PORT: 3000
      },
      error_file: "./logs/error.log",
      out_file: "./logs/out.log",
      log_file: "./logs/combined.log",
      time: true,
      watch: false,
      ignore_watch: ["node_modules", ".next", "logs"],
      autorestart: true,
      max_memory_restart: "500M",
      merge_logs: true
    }
  ]
};
