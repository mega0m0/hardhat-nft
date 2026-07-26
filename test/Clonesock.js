import { expect } from "chai";
import hre from "hardhat";

describe("Clonesock", function () {
  async function deployClonesockAndMintTokenFixture() {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();

    const [owner, otherAccount] = await ethers.getSigners();

    const Clonesock = await ethers.getContractFactory("Clonesock");
    const clonesockInstance = await Clonesock.deploy(owner.address);
    await clonesockInstance.waitForDeployment();

    await clonesockInstance.safeMint(otherAccount.address, "1.json");

    return { clonesockInstance, owner, otherAccount };
  }

  it("be able to mint a token", async function () {
    const { networkHelpers } = await hre.network.getOrCreate();

    const { clonesockInstance, otherAccount } = await networkHelpers.loadFixture(
      deployClonesockAndMintTokenFixture
    );

    expect(await clonesockInstance.ownerOf(0)).to.equal(otherAccount.address);
  });

  it("fails to transfer tokens from the wrong address", async function () {
    const { ethers, networkHelpers } = await hre.network.getOrCreate();

    const { clonesockInstance, otherAccount: nftOwnerAccount } = await networkHelpers.loadFixture(
      deployClonesockAndMintTokenFixture
    );

    const [, , notNftOwnerAccount] = await ethers.getSigners();

    expect(await clonesockInstance.ownerOf(0)).to.equal(nftOwnerAccount.address);

    await expect(
      clonesockInstance
        .connect(notNftOwnerAccount)
        .transferFrom(nftOwnerAccount.address, notNftOwnerAccount.address, 0)
    ).to.be.revertedWithCustomError(clonesockInstance, "ERC721InsufficientApproval")
     .withArgs(notNftOwnerAccount.address, 0);
  });
});