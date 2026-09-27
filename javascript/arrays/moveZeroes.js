// Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements.

// Note that you must do this in-place without making a copy of the array.

const moveZeros = (nums)=>{
    // two pointer approach 
    // x -> position of the next non-zero element
    // i -> iterator

    // on each iteration we check if the current element is not zero, 
    // if it is not zero we place it at the x position and increment x

    let x = 0;
    for(let i = 0; i< nums.length; i++){
        if(nums[i] !== 0){
            nums[x] = nums[i]
            x++
        }
    }

    while(x < nums.length){
        nums[x] = 0
        x++
    }
    return nums
}

console.log(moveZeros([0,1,0,3,0,0,4,0,7,12])) 