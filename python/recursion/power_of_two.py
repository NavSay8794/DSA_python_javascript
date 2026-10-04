# Write a recursive function isPowerOfTwo(n) that returns true if n is a power of 2, otherwise

#Approach: when we find the power of 2 the we basically divide the number by 2 till we reach 1
# base case: if n == 1 then its a power of 2 -> return true else if n< 1 or n%2!= 0 then return false

def power_of_two(n):
    if n == 1:
        return True
    if n < 1 or n%2 != 0:
        return False
    return power_of_two(n/2)

print(power_of_two(15))