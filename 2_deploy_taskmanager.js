const SimpleTaskManager = artifacts.require("SimpleTaskManager");

module.exports = function (deployer) {
  deployer.deploy(SimpleTaskManager);
};
