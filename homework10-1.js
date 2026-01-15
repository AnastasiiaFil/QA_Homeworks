// Initial array of user objects
var arr = [
    {
        userName: "Test",
        lastName: "Test",
        email: "test.test@gmail.com"
    },
    {
        userName: "Dmitro",
        lastName: "Porohov",
        email: "dmitro.porohov@yahoo.com"
    },
    {
        userName: "Andrii",
        lastName: "",
        email: "andrii@mail.ru" // NOT Allowed
    },
];

// Regular expression for email validation:
// ^                        -> start of the string
// [a-zA-Z0-9]+             -> first word before '@': one or more latin letters a–z/A–Z or digits 0–9
// (\.[a-zA-Z0-9]+)?        -> optional second word:
//                              - '.' literal dot
//                              - followed by one or more letters or digits
//                              - '?' means the whole group is optional
// @                        -> mandatory '@' symbol
// (gmail\.com|yahoo\.com)  -> allowed domains only:
//                              - gmail.com OR yahoo.com
// \.                       -> escaped dot (literal '.')
// $                        -> end of the string
var emailPattern = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)?@(gmail\.com|yahoo\.com)$/;

// Create a new array with only trusted emails
var trustedEmails = arr
    // Step 1: extract email from each user object
    .map(user => user.email)
    // Step 2: keep only emails that match the regular expression
    .filter(email => emailPattern.test(email));

// Output the final result to the console
console.log("Trusted emails: ", trustedEmails, "\n\n");