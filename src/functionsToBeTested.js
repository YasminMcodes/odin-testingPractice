function capitalize(string) {

    let char0 = string.charAt(0).toUpperCase();
    let rest = string.slice(1);
    return char0 + rest;
}
function reverseString(string) {
    let newString = '';
    for (i = string.length - 1; i >= 0; i--) {
        newString += string[i];
    }
    return newString;
}
const calculator = {
    add(a, b) {
        return a + b;
    },
    subtract(a, b) {
        return a - b;
    },
    multiply(a, b) {
        return a * b;
    },
    divide(a, b) {
        return a / b;
    }
}
function analyzeArray(array) {
    const object = {

    }
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    object.average = sum / array.length;
    let min = array[0];
    let max = array[0];
    for (let i = 0; i < array.length; i++) {
        if (min > array[i]) {
            min = array[i];
        }
        if (max < array[i]) {
            max = array[i];
        }
    }
    object.min = min;
    object.max = max;
    object.length = array.length;
    return object;
}

function caesarCipher(string, shift) {
    let result = '';
    for (let i = 0; i < string.length; i++) {
        const char = string[i];
        const code = char.charCodeAt(0);
        if (code < 65 || (code > 90 && code < 97) || code > 122) {
            result += char;
            continue;
        }
        if (code >= 97 && code <= 122) {
            let shifted = code + shift;
            if (shifted > 122) {
                shifted = shifted - 26;
            }
            result += String.fromCharCode(shifted);
        } else {
            let shifted = code + shift;

            if(shifted > 90) {
                shifted = shifted - 26;
            }
            result += String.fromCharCode(shifted);
        }
    }
    return result;
}

export {capitalize, reverseString, calculator, analyzeArray, caesarCipher};