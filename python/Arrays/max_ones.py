# Given a binary array nums, return the maximum number of consecutive 1's in the array.

def max_ones(nums):
    # here we keep 2 counters , one will keep track of the current number of consecutive ones
    # the other will keep track of the maximum number of consecutive ones

    currCount = 0
    maxCount = 0

    for i in nums:
        if i == 1:
            currCount += 1
        else:
            maxCount = max(maxCount, currCount)
            currCount = 0

    return max(maxCount, currCount)


print(max_ones([1,1,0,1,1,1,1,0,0,0,1,1,1,1,1,0,0,1,1,1]))