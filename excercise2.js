// Part 1 the previous excercise

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

console.log("--- Starting Loop ---");

for (let i = 0; i < numbers.length; i++) {
    let currentNum = numbers[i];

    // Part 3: Stop the loop when it reaches 10
    if (currentNum === 10) {
        console.log("Reached 10, breaking loop...");
        break;
    }

    // Part 2: Skip even numbers
    if (currentNum % 2 === 0) {
        continue; // This skips the console.log below and goes to the next iteration
    }

    // Part 1: Print the value
    console.log(currentNum);
}

console.log("the loop ends");