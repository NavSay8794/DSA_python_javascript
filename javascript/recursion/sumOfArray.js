// Write a function sum(n) that calculates the sum of all numbers in an array arr using recursion. It sums from index 0 to n.

// Approach: we have the lengt of an array -> n which will be passses to the function 
// 1. base case: when n == 0 then we return arr[0]
// 2. else return arr[n] + sum(n-1)

let arr = [1,2,3,4,5,6,7,8,9,10]
const sumOfArray = (n) =>{
    if (n == 0) return arr[0]

    return arr[n] + sumOfArray(n-1)
}

console.log(sumOfArray(arr.length -1))