# Given an integer array nums and an integer val, remove all occurrences of val in nums in-place. 
# The order of the elements may be changed. Then return the number of elements in nums which are not equal to val.
# Consider the number of elements in nums which are not equal to val be k, to get accepted, you need to do the following things:
# Change the array nums such that the first k elements of nums contain the elements which are not equal to val. The remaining elements of nums are not important as well as the size of nums.
# Return k.

def remove_element(nums, val):
    # this problem can be solved using 2 pointer approach
    # similar to remove duplicates, x-> will track position where we place the elements which are not equl to val
    # i -> will be the iterator which will loop through the array

    x = 0

    for i in range(len(nums)):
        if nums[i] != val:
            nums[x] = nums[i]
            x +=1
    while (x+1) < len(nums):
        nums[x+1]= '_'
        x +=1
    
    return nums

print(remove_element([3,2,3,4,5,3,2,3], 3))