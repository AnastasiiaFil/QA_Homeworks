function checkProbabilityTheory(count) {
    let evenCount = 0;
    let oddCount = 0;

    for (let i = 0; i < count; i++) {
        // Generate random integer from 100 to 1000 inclusive
        let randomNumber = Math.floor(Math.random() * (1000 - 100 + 1)) + 100;

        // Check if number is even or odd
        if (randomNumber % 2 === 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }

    // Calculate percentages
    let evenPercentage = (evenCount / count * 100).toFixed(2);
    let oddPercentage = (oddCount / count * 100).toFixed(2);

    // Output results
    console.log("Total generated numbers:", count);
    console.log("Even numbers:", evenCount);
    console.log("Odd numbers:", oddCount);
    console.log("Even vs Odd percentage:", evenPercentage + "% | " + oddPercentage + "%");
}

// Example call
checkProbabilityTheory(113);