// Write a function that reverses a string. The input string is given as an array of characters s.

// You must do this by modifying the input array in-place with O(1) extra memory.

const reverseString = (str)=>{
    // two pointers one will start at the beginning and other at the end of the string
    // i will increase and j will decreast until they meet in the middle

    // every iteration we will swap the element at ith position ith the element at jth position
    // because i is moving forward and j is moving backward, they will meet in the middle and we will have reversed the string

    let i = 0, j = str.length - 1;
    while(i<=j){
        let temp = str[i]
        str[i]= str[j]
        str[j]= temp
        i++;
        j--
    }

    return str
}

console.log(reverseString(["h","e","l","l","o"])) // ["o","l","l","e","h"]