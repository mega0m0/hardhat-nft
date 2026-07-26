import fs from "fs";
import { defineConfig } from "hardhat/config";
import hardhatToolboxMochaEthersPlugin from "@nomicfoundation/hardhat-toolbox-mocha-ethers";

const privateKey = fs.readFileSync(".secret").toString().trim();
const infuraProjectID = fs.readFileSync(".infura").toString().trim();
const etherscanApiKey = fs.readFileSync(".etherscan").toString().trim();

export default defineConfig({
  plugins: [hardhatToolboxMochaEthersPlugin],
  solidity: {
    version: "0.8.28",
  },
  networks: {
    localhost: {
      type: "http",
      url: "http://127.0.0.1:8545",
    },
    sepolia: {
      type: "http",
      url: "https://sepolia.infura.io/v3/" + infuraProjectID,
      accounts: [privateKey],
      chainId: 11155111,
    },
  },
  verify: {
    etherscan: {
      apiKey: etherscanApiKey,
    },
  },
});