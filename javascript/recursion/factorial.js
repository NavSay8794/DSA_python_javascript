// Write a recursive function fact(n) that returns the factorial of a number n.

// Approach: factorial of a number is found by multiplying the number with its value reduced by one iteratively
// 1. Base Case: if n == 0 return 1 as factoral of 0! is 1
// 2. else return number * factorial(number-1)

const factorial = (n)=>{
    if (n == 0) return 1

    return n * factorial(n-1)
}

console.log(factorial(7))