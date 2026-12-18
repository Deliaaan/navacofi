module.exports = {
  apps: [
    {
      name: "nava-cofi",
      script: "./node_modules/next/dist/bin/next",
      args: "start",
      cwd: "./",
      instances: "max",
      exec_mode: "fork"
    }
  ]
};