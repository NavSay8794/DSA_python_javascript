// Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.

// You must implement a solution with a linear runtime complexity and use only constant extra space.

const singleNumber = (nums)=>{
    // for this problem we use XOR operation 
    // a XOR a = 0 and a XOR 0 = a -> so when a number is XORed with itself we get 0 and 
    // when a number is XORed with 0 we get the number itself
    // since in the array every element appears twice , those element after xor will give 0 and 
    // single number after xoring wihg 0 will give the single number itself
    let result = 0

    for(let num of nums){
        result ^= num
    }

    return result
}

console.log(singleNumber([4,1,2,1,2])) // 4