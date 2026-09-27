# Given a non-empty array of integers nums, every element appears twice except for one. Find that single one.

# You must implement a solution with a linear runtime complexity and use only constant extra space.

def single_number(nums):
    # for this problem we use XOR operation 
    # a XOR a = 0 and a XOR 0 = a -> so when a number is XORed with itself we get 0 and 
    # when a number is XORed with 0 we get the number itself
    # since in the array every element appears twice , those element after xor will give 0 and 
    # single number after xoring wihg 0 will give the single number itself
    result = 0

    for num in nums:
        result ^= num

    return result

print(single_number([4,1,2,1,2])) # 4