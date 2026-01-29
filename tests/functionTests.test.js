import { sum, capitalize, reverseString, calculator, analyzeArray,caesarCipher } from '../src/functionsToBeTested.js';



test("adds two numbers", () => {
    expect(sum(2, 3)).toBe(5);
});

test("Capitalizes the first char", () => {
    expect(capitalize("alesia")).toBe("Alesia");
})

test("reverses a string", () => {
    expect(reverseString("word")).toBe("drow");
})

describe("calculator", () => {
    test("adds two numbers", () => {
        expect(calculator.add(2, 3)).toBe(5);
    });

    test("subtracts two numbers", () => {
        expect(calculator.subtract(10, 4)).toBe(6);
    });

    test("multiplies two numbers", () => {
        expect(calculator.multiply(3, 5)).toBe(15);
    });

    test("divides two numbers", () => {
        expect(calculator.divide(20, 4)).toBe(5);
    });

    test("division by zero returns Infinity", () => {
        expect(calculator.divide(5, 0)).toBe(Infinity);
    });
});

test("analyze Array function ", () => {
    expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
        average: 4,
        min: 1,
        max: 8,
        length: 6
    })
});

test("shifts lowercase letters", ()=> {
    expect(caesarCipher("abc", 1)).toBe("bcd");
});
test("wraps from z to a", ()=>{
    expect(caesarCipher("xyz",3)).toBe("abc");
});
test("preserves case", ()=> {
    expect(caesarCipher("HeLLo",3)).toBe("KhOOr");
});
test("leaves punctuation unchagned", ()=>{
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!")
});

