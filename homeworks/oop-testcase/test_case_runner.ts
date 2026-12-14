import { TestCase } from "./test_case";

const loginTest = new TestCase(
  "TC-1",
  "Login with valid creds",
  "Dashboard is visible",
);

loginTest.addStep("Open login page");
loginTest.addStep("Enter valid username and password");
loginTest.addStep("Click Login button");

console.log("--- Run #1 ---");
const statusRun1 = loginTest.run("Error message: Invalid credentials");
console.log(`Returned status: ${statusRun1}`);
loginTest.printSummary();

loginTest.reset();

console.log("\n--- Run #2 ---");
const statusRun2 = loginTest.run("Dashboard is visible");
console.log(`Returned status: ${statusRun2}`);
loginTest.printSummary();
