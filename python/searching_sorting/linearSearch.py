# Linear Search is a simple search algorithm used to find a specific element in an array. 
# It checks each element of the array one by one until the target value is found or the end of the array is reached.

# Approach: simple approach we take a pointer and travel through the array and check whether the element at the ith index
# is equal to the target value. if yes returrn the index


def linSearch(nums, target):
    for i in range(len(nums)):
        if nums[i] == target:
            return i

    return -1

print(linSearch([2,4,6,8,10], 7))