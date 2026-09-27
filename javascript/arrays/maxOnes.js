// Given a binary array nums, return the maximum number of consecutive 1's in the array.

const mmxOnes = (nums)=>{
    // here we keep 2 counters , one will keep track of the current number of consecutive ones
    // the other will keep track of the maximum number of consecutive ones

    let currCount = 0, maxCount = 0

    for(let i=0; i< nums.length; i++){
        if(nums[i] === 1){
            currCount++
        }else{
            maxCount = Math.max(maxCount, currCount)
            currCount = 0
        }
    }
    return Math.max(maxCount, currCount)
}

console.log(mmxOnes([1,1,0,1,1,1,1,0,0,0,1,1,1,1,1,0,0,1,1,1]))