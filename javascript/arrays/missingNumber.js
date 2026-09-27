// Given an array nums containing n distinct numbers in the range [0, n], 
// return the only number in the range that is missing from the array.

const missingNumber = (nums)=>{
    // to find the nissing number in a range from 0 to n , which the list of n natural numbers
    // we first need to find the sum of n natural numbers and then we need to find the sum of the given array
    // when we subtract the sum of the given array from the sum of n natural numbers we will get the missing number
    // sum of n natural numbers = n * (n+1) /2

    let sumN = (nums.length * (nums.length + 1))/2
    let sumArr = nums.reduce((total, num)=>total + num, 0)

    return sumN - sumArr
}

console.log(missingNumber([3,0,1])) // 2