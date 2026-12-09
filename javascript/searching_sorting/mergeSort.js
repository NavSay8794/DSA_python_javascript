// Given an array of integers nums, sort the array in ascending order and return it.

// You must solve the problem without using any built-in functions in O(nlog(n)) time complexity and with the smallest space complexity possible.

// Approach
// Divide and Conquer: 1. we keep dividing the array into 2 halves till we reach to only one element
// Base case: if arr.length <= 1 return arr[0] ... becasue single element in an array is always sorted
//  now we divide the array in left and right halves till we reach the base case.
// after that we merge the sorted left and right

/**
 * arr = [8,4,6,5,9,1,3,2]
 * 
 * first we divide into left and rigyht
 * letft. = [ 8,4,6,5]
 * right. = [9,1,3,2]
 * 
 * the since the base condition is not reached we agaoin divide
 * 
 * for [8,4,6,5] -> left = [8,4] and right = [6,5]
 * for [9,1,3,2] -> left = [9,1] and right = [3,2]
 * 
 * amd finally we woudl have single element arrays as below
 * 
 * [8] [4] [6] [5] [9] [1] [3] [2]
 * 
 * now once we have left [8] and right [4] we  return and merge these sorted arrays and returrn the sorted array => [4,8]
 * 
 * and hence  for [6] and [5] we return [5,6]
 * for [9] and [1] we return [1,9]
 * for [3] and [2] we return [2,3]
 * 
 * aftwe this we have 2 left and right -> [4,8] and [5,6] and we merge these 2 arrays after sorting and return [4,5,6,8]
 * 
 * similarly for [1,9] and [2,3] we return [1,2,3,9]
 * 
 * finally we would merge [4,5,6,8] and [1,2,3,9] and return the final sorted array [1,2,3,4,5,6,8,9]
 */


// helper function
const merge = (arr1, arr2) =>{
    let i = 0, j = 0, result = []
    while( i< arr1.length && j< arr2.length) {
        if(arr1[i] < arr2[j]){
            result.push(arr1[i])
            i++
        }else{
            result.push(arr2[j])
            j++
        }
    }

    while(i< arr1.length){
        result.push(arr1[i])
        i++
    }
    while(j< arr2.length){
        result.push(arr2[j])
        j++
    }
    return result
}


// main function

const mergeSort = (arr) =>{
    
    // now for the base case
    if(arr.length <=1) return arr
    //we find the mid
    let mid = Math.floor(arr.length/2)

    // create left and right arrays
    let left = mergeSort(arr.slice(0,mid))
    let right = mergeSort(arr.slice(mid))

    // once we get cingle element arrays we merge them 
    return merge(left, right)
}


console.log(mergeSort([8,4,6,5,9,1,3,2]))