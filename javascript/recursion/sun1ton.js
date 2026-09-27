// Write a function sum(n) that calculates the sum of the first n natural numbers using recursion.

//approach: now when using recursion to find the sum of n natural numbers we have to have
//1. base case => return the base value where recursion to end : for ex here when n == 1 return 1
// 2. else we return the number plus same function recursive call using n-1 : n+ sum(n-1)

const sum1toN = (n)=>{
    //base case n==1
    if(n == 1) return 1

    return n + sum1toN(n-1)
}

console.log(sum1toN(10))