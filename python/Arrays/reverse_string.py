# Write a function that reverses a string. The input string is given as an array of characters s.

# You must do this by modifying the input array in-place with O(1) extra memory.

def reverse_string(str):
    # two pointers one will start at the beginning and other at the end of the string
    # i will increase and j will decreast until they meet in the middle

    # every iteration we will swap the element at ith position ith the element at jth position
    # because i is moving forward and j is moving backward, they will meet in the middle and we will have reversed the string

    i = 0
    j = len(str)-1

    while i<=j:
        temp = str[i]
        str[i]= str[j]
        str[j]= temp

        i += 1
        j -= 1
           
    return str


print(reverse_string(["h","e","l","l","o"])) # ["o","l","l","e","h"]