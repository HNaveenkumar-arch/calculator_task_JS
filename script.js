var chooseval;
do {
    console.log("1. Addition");
    console.log("2. Subtraction");
    console.log("3. Multiplication");
    console.log("4. Division");
    console.log("5. Exit");
    chooseval = prompt("Enter your choice (1-5):");
    if (chooseval == 1) {
        var a1 = Number(prompt("Enter first number:"));
        var b1 = Number(prompt("Enter second number:"));
        console.log("Result:", a1 + b1);
    }else if (chooseval == 2) {
        var a2 = Number(prompt("Enter first number:"));
        var b2 = Number(prompt("Enter second number:"));
        console.log("Result:", a2 - b2);
    }else if (chooseval == 3) {
        var a3 = Number(prompt("Enter first number:"));
        var b3 = Number(prompt("Enter second number:"));
        console.log("Result:", a3 * b3);
    }else if (chooseval == 4) {
        var a3 = Number(prompt("Enter first number:"));
        var b3 = Number(prompt("Enter second number:"));
        console.log("Result:", a3 / b3);
    }

} while (chooseval != 5);

console.log("Calculator Closed");