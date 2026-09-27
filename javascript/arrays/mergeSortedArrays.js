// You are given two integer arrays nums1 and nums2, sorted in non-decreasing order, and two integers m and n, 
// representing the number of elements in nums1 and nums2 respectively.

// Merge nums1 and nums2 into a single array sorted in non-decreasing order.

// The final sorted array should not be returned by the function, but instead be stored inside the array nums1. 
// To accommodate this, nums1 has a length of m + n, where the first m elements denote the elements that should be merged, 
// and the last n elements are set to 0 and should be ignored. nums2 has a length of n.


const mergeSortedArrays = (nums1, m, nums2, n)=>{
    // Approach: since the arrays are sorted we need to compare each value from both arrays and push each value into nums1
    // since we cant make a new array we will start by filling the nums 1 array from the back
    // p1-> pointer for nums1, p2-> pointer for nums2

    let p1 = m-1, p2 = n-1

    for(let i = 0; i< m+n; i++){
        if(p2<0 || (p1 >= 0 && (nums1[p1] > nums2[p2]))){
            nums1[m+n-1-i] = nums1[p1]
            p1--
        }else{
            nums1[m+n-1-i] = nums2[p2]
            p2--
        }
    }

    return nums1
}

console.log(mergeSortedArrays([1,3,5,0,0,0], 3, [2,4,6], 3)) // [1,2,3,4,5,6]