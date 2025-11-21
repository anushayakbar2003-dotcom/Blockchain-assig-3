module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 7545, // same port Ganache is using
      network_id: "5777" // match any network id
    },
  },
  compilers: {
    solc: {
      version: "0.8.21"
    }
  }
};
