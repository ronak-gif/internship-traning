// Create an object firstlu
let employee = {
    id: 101,
    name: "Ronak",
    department: "IT",
    salary: 50000
};

console.log("Original Object:");
console.log(employee);

employee.address = "Kathmandu";
console.log("\nAfter Adding Address:");
console.log(employee);

employee.salary = 60000;
console.log("\nAfter Updating Salary:");
console.log(employee);

delete employee.department;
console.log("\nAfter Deleting Department:");
console.log(employee);