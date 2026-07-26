import hre from "hardhat";

(async () => {
  try {
    const { ethers } = await hre.network.getOrCreate();

    const [deployer] = await ethers.getSigners();
    console.log("Deploying với tài khoản:", deployer.address);

    const Clonesock = await ethers.getContractFactory("Clonesock");
    const clonesockInstance = await Clonesock.deploy(deployer.address);

    await clonesockInstance.waitForDeployment();

    console.log(`Deployed contract at ${await clonesockInstance.getAddress()}`);
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  }
})();