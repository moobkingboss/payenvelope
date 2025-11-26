// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {FHE} from "@fhevm/solidity/lib/FHE.sol";
import {euint32} from "@fhevm/solidity/lib/FHE.sol";

contract PayrollCore is ZamaEthereumConfig {
    using FHE for euint32;
    struct Employee {
        address employeeAddress;
        euint32 salary;
        uint256 lastPayment;
        bool active;
    }

    mapping(address => Employee) public employees;
    address public owner;

    event EmployeeAdded(address indexed employee);
    event PaymentProcessed(address indexed employee, euint32 amount);

    constructor() {
        owner = msg.sender;
    }

    function addEmployee(
        address employeeAddress,
        euint32 encryptedSalary
    ) external {
        require(msg.sender == owner, "Not owner");
        employees[employeeAddress] = Employee({
            employeeAddress: employeeAddress,
            salary: encryptedSalary,
            lastPayment: 0,
            active: true
        });
        emit EmployeeAdded(employeeAddress);
    }

    function processPayment(address employeeAddress) external {
        Employee storage employee = employees[employeeAddress];
        require(employee.active, "Employee not active");
        employee.lastPayment = block.timestamp;
        emit PaymentProcessed(employeeAddress, employee.salary);
    }
}


