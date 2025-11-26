import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy PayrollCore
  console.log("\nDeploying PayrollCore...");
  const PayrollCore = await ethers.getContractFactory("PayrollCore");
  const payrollCore = await PayrollCore.deploy();
  await payrollCore.waitForDeployment();
  const payrollCoreAddress = await payrollCore.getAddress();
  console.log("PayrollCore deployed to:", payrollCoreAddress);

  // Deploy EmployeeRegistry
  console.log("\nDeploying EmployeeRegistry...");
  const EmployeeRegistry = await ethers.getContractFactory("EmployeeRegistry");
  const employeeRegistry = await EmployeeRegistry.deploy();
  await employeeRegistry.waitForDeployment();
  const employeeRegistryAddress = await employeeRegistry.getAddress();
  console.log("EmployeeRegistry deployed to:", employeeRegistryAddress);

  // Deploy TaxCalculator
  console.log("\nDeploying TaxCalculator...");
  const TaxCalculator = await ethers.getContractFactory("TaxCalculator");
  const taxCalculator = await TaxCalculator.deploy();
  await taxCalculator.waitForDeployment();
  const taxCalculatorAddress = await taxCalculator.getAddress();
  console.log("TaxCalculator deployed to:", taxCalculatorAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("PAYROLL_CORE:", payrollCoreAddress);
  console.log("EMPLOYEE_REGISTRY:", employeeRegistryAddress);
  console.log("TAX_CALCULATOR:", taxCalculatorAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`PAYROLL_CORE_ADDRESS=${payrollCoreAddress}`);
  console.log(`EMPLOYEE_REGISTRY_ADDRESS=${employeeRegistryAddress}`);
  console.log(`TAX_CALCULATOR_ADDRESS=${taxCalculatorAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });