const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("MyToken", function () {
  it("mints initial supply and allows transfers", async function () {
    const [owner, addr1] = await ethers.getSigners();
    const MyToken = await ethers.getContractFactory("MyToken");
    const token = await MyToken.deploy("TechCrushToken", "TCT", ethers.utils.parseUnits("1000000", 18));
    await token.deployed();

    const totalSupply = await token.totalSupply();
    expect(totalSupply).to.equal(ethers.utils.parseUnits("1000000", 18));

    await token.transfer(addr1.address, ethers.utils.parseUnits("100", 18));
    const bal = await token.balanceOf(addr1.address);
    expect(bal).to.equal(ethers.utils.parseUnits("100", 18));
  });
});
