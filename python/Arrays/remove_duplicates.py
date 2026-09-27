# Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same.

# Consider the number of unique elements in nums to be k​​​​​​​​​​​​​​. After removing duplicates, return the number of unique elements k.

# The first k elements of nums should contain the unique numbers in sorted order. The remaining elements beyond index k - 1 can be ignored.

def remove_duplicates(nums):
    # we will be using two pointer approach 
    # x will be the pointer which will keep a track of the positions where we want to place the unique elements
    # i will be the iterator pointer which will loop through the array

    x = 0

    for i in range(len(nums)):
        # if the current element is not equal to the last unique element we found, we place it at the position x and increment x
        if nums[i] != nums[x]:
            x += 1
            nums[x] = nums[i]

    x +=1
    #question says that once you found the unique elements and they are placed at the start of the array,
    # the rest of the positions can be filled with any values
    # since x holds the position where the last unique element is placed, we start with that position and fill the array
    while x < len(nums):
        nums[x] = '_'
        x += 1  

    return nums


print(remove_duplicates([1,1,2,2,3,4,4,5])) # [1,2,3,4,5,'_','_','_']