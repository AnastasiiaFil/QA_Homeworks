// 1. 'number' + 3 + 3
// 'number' is a string, so + is for concatenation
// 'number' + 3 → 'number3' + 3 → 'number33'
// Result: number33
console.log('number' + 3 + 3);

// 2. null + 3
// null is converted to number 0
// 0 + 3 = 3
// Result: 3
console.log(null + 3);

// 3. 5 && "qwerty"
// && returns the first falsy value or the last truthy value
// 5 and "qwerty" is truthy
// Result: qwerty
console.log(5 && "qwerty");

// 4. +'40' + +'2' + "hillel"
// unary + converts strings to numbers
// We have +'40' → 40 as well as +'2' → 2 (40 + 2 = 42)
// "hillel" is a string, so + is for concatenation: 42 + "hillel" → "42hillel"
// Result: 42hillel
console.log(+'40' + +'2' + "hillel");

// 5. '10' - 5 === 6
// '10' is converted to number 10: 10 - 5 = 5
// 5 === 6 → false
// Result: false
console.log('10' - 5 === 6);

// 6. true + false
// true and falsw is converted to number 1 and 0 respectively
// 1 + 0 = 1
// Result: 1
console.log(true + false);

// 7. '4px' - 3
// '4px' cannot be converted to a number
// Result: NaN
console.log('4px' - 3);

// 8. '4' - 3
// '4' is converted to number 4
// 4 - 3 = 1
// Result: 1
console.log('4' - 3);

// 9. '6' + 3 ** 0
// exponentiation has higher priority: 3 ** 0 = 1
// '6' is a string, so + is for concatenation: '6' + 1 → "61"
// Result: 61
console.log('6' + 3 ** 0);

// 10. 12 / '6'
// '6' is converted to number 6
// 12 / 6 = 2
// Result: 2
console.log(12 / '6');

// 11. '10' + (5 === 6)
// 5 === 6 → false
// + is for concatenation: '10' + false → "10false"
// Result: 10false
console.log('10' + (5 === 6));

// 12. null == ''
// null is only equal to undefined
// null == '' → false
// Result: false
console.log(null == '');

// 13. 3 ** (9 / 3)
// 9 / 3 = 3
// 3 ** 3 = 27
// Result: 27
console.log(3 ** (9 / 3));

// 14. !!'false' == !!'true'
// non-empty strings are truthy, !! converts a value to boolean
// true == true → true
// Result: true
console.log(!!'false' == !!'true');

// 15. 0 || '0' && 1
// && has higher priority than || and 
// && returns the first falsy value, or the last truthy value if all are truthy
// '0' && 1 → 1
// || returns the first truthy value, or the last value if none are truthy
// 0 || 1 → 1
// Result: 1
console.log(0 || '0' && 1);

// 16. (+null == false) < 1
// Unary + converts a value to a number: +null → 0
// false is converted to number 0: 0 == 0 → true
// In numeric comparison, booleans are converted to numbers: true → 1
// 1 < 1 → false
// Result: false
console.log((+null == false) < 1);

// 17. false && true || true
// && is evaluated first: false && true → false (returns the first falsy value)
// false || true → true (returns the first truthy value)
// Result: true
console.log(false && true || true);

// 18. false && (false || true)
// (false || true) → true (returns the first truthy value)
// false && true → false (returns the first falsy value)
// Result: false
console.log(false && (false || true));

// 19. (+null == false) < 1 ** 5
// exponentiation has higher priority: 1 ** 5 = 1
// +null → 0: 0 == false → true
// true → 1: 1 < 1 → false
// Result: false
console.log((+null == false) < 1 ** 5);
