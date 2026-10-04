# Binary Search is an efficient algorithm used to find the position of a target value within a sorted array. 
# Unlike linear search, it repeatedly divides the search interval in half, significantly reducing the number of comparisons.

#Approach: since the arrray is always sorted we basically have left and right pointers and find the mid of the array
# if the target is greater than the mid that means we donnt have to cinsider the values on the left of mid so left becomes mid+1
# similarly if target is lesser than the mid then we dont consider the right of the nid and hence right becomes mid -1
# this way oneach iteration we divide the array till we get the target else we return -1

import math

def binSearch(nums, target):
    left = 0
    right = len(nums) -1

    while left <= right:
        mid = math.floor((left+right)/2)

        if target == nums[mid]:
            return mid
        elif target > nums[mid]:
            left = mid +1
        else:
            right = mid -1
    return -1


print(binSearch([2,3,6,7,8,10,14],9))