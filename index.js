const add = (a, b) => {
    return a + b;
};

const subtract = (a, b) => {
    return a - b;
};

const multiply = (a, b) => {
    return a * b;
};

const divide = (a, b) => {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
};

//logarithm function that takes two arguments a and b and returns the logarithm of a with base b
const logarithm = (a, b) => {
    if (a <= 0 || b <= 0 || b === 1) {
        return "Invalid input for logarithm";
    }
    return Math.log(a) / Math.log(b);
}


const modulo = (a, b) => {
    if (b === 0) {
        return "Cannot perform modulo by zero";
    }
    return a % b;
}

const exponentiate = (a, b) => {
    return Math.pow(a, b);
}

add(5, 3);
add(10, 15);
subtract(20, 5);
multiply(4, 6);
divide(10, 2);
exponentiate(2, 3);