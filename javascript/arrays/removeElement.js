// Given an integer array nums and an integer val, remove all occurrences of val in nums in-place. 
// The order of the elements may be changed. Then return the number of elements in nums which are not equal to val.
// Consider the number of elements in nums which are not equal to val be k, to get accepted, you need to do the following things:
// Change the array nums such that the first k elements of nums contain the elements which are not equal to val. The remaining elements of nums are not important as well as the size of nums.
// Return k.

const remooveElement = (nums, val) =>{
    // this problem can be solved using 2 pointer approach
    // similar to remove duplicates, x-> will track position where we place the elements which are not equl to val
    // i -> will be the iterator which will loop through the array
    let x = 0

    for(let i = 0; i< nums.length; i++){
        if(nums[i]!== val){
            nums[x] = nums[i]
            x++
        }
    }

    while(x < nums.length){
        nums[x] = "_"
        x++
    }

    return nums
}

console.log(remooveElement([3,2,3,4,5,3,2,3], 3))