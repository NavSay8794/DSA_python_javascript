// You are given an array prices where prices[i] is the price of a given stock on the ith day.

// You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future
// to sell that stock.

// Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.

const buySellStocks = (prices)=>{
    // we need to maintain the lowest price value
    // now since the stocks cant be sold on the day before they are bought, the lowest price will always be in the same direction
    // as we traverse the array, so will maintain the lowest price and check if the current price is greater than the lowest price,
    // we will maintain the max profit which is calculated by current price - lowest price

    let minValue = prices[0];
    let maxProfit = 0

    for(let i = 1; i< prices.length; i++){
        if(prices[i] < minValue){
            minValue = prices[i];
        }

        maxProfit  = Math.max(maxProfit, prices[i]- minValue)

    }

    return maxProfit
}

console.log(buySellStocks([7,1,5,3,6,4,7])) // 5