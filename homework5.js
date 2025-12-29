// Object that stores services and their prices
var services = {
    "стрижка": "60 грн",
    "гоління": "80 грн",
    "Миття голови": "100 грн"
};

// Add a new service dynamically
services['Розбити скло'] = "200 грн";


/*
  Method price()
  Calculates and returns the total price of all services
*/
services.price = function () {
    var total = 0;
    // Get all values from the services object (includes methods/functions)
    var values = Object.values(this);
    // Loop through all values of the object
    for (var i = 0; i < values.length; i++) {
        // Check if the current value is a string (means price)
        if (typeof values[i] === "string") {
            // Convert the price string to an integer number
            var number = Number.parseInt(values[i]);
            // Add the parsed number to the total sum value
            total += number;
        }
    }

    return total;
};

/*
  Method minPrice()
  Finds and returns the minimum service price
*/
services.minPrice = function () {
    var values = Object.values(this);
    // Variable to store minimum value (at the beginning contains first value of the array)
    var min = Number.parseInt(values[0]);

    // Loop through all values (starting from second)
    for (var i = 1; i < values.length; i++) {
        // Continue only with string values (prices)
        if (typeof values[i] === "string") {
            var number = Number.parseInt(values[i]);
            // Leave setted price as minimum or update minimum if smaller value found
            if (number < min) {
                min = number;
            }
        }

    }

    return min;
};

/*
  Method maxPrice()
  Finds and returns the maximum service price
*/
services.maxPrice = function () {
    var values = Object.values(this);
    // Variable to store maximum value (at the beginning contains first value of the array)
    var max = Number.parseInt(values[0]);

    // Loop through all values (starting from second)
    for (var i = 1; i < values.length; i++) {
        // Continue only with string values (prices)
        if (typeof values[i] === "string") {
            var number = Number.parseInt(values[i]);
            // Leave setted price as maximum or update minimum if bigger value found
            if (number > max) {
                max = number;
            }
        }
    }

    return max;
};

console.log("\nTotal price:", services.price(), "грн\n");
console.log("Min price:", services.minPrice(), "грн\n");
console.log("Max price:", services.maxPrice(), "грн\n");