// Function pow calculates x raised to the power y
function pow(x, y) {
    // Variable to store the result
    let result = 1;

    // Loop runs y times
    for (let i = 1; i <= y; i++) {
        // Multiply result by x on each iteration
        result = result * x;
    }

    // Return the final result
    return result;
}
