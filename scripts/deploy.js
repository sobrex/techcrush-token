const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with", deployer.address);
  const MyToken = await hre.ethers.getContractFactory("MyToken");
  const token = await MyToken.deploy("TechCrushToken", "TCT", hre.ethers.utils.parseUnits("1000000", 18));
  await token.deployed();
  console.log("Token deployed to:", token.address);
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
