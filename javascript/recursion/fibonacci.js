// The Fibonacci sequence is a famous mathematical series in which each number is the sum of two preceding ones
//  It’s defined by the recurrence relation:
// F(0) = 0
// F(1) = 1
// F(n) = F(n-1) + F(n-2) for n > 1

//Approach: we calculate the sum of a nd b and then we asssign a = b and b = c and then call the function with new a nd b
// hence f(5) = f(4) + f(3)
//       f(4) = f(3) + f(2) and f(3) = f(2) + f(1)
//       f(2) = f(1) + f(0) and we have f(1) = 1 and f(0) = 0
// thus f(2) = 1+0 = 1 , f(3) = f(2)+ f(1) = 1 + 1 = 2
// f(4) = f(3) + f(2) = 2 + 1 = 3 and finally f(5) = f(4)+ f(3) = 3 + 2 = 5


const fibo = (n) =>{
    if (n == 1) return 1
    if (n == 0) return 0

    return fibo(n-1) + fibo(n-2)
}

console.log(fibo(7))