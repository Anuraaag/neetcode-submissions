class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {

        const rightMaxArray = [...prices];
        let maxVal = prices[prices.length-1];
        for (let i = prices.length-2; i >= 0; i -= 1) {
            if (rightMaxArray[i] < maxVal) {
                rightMaxArray[i] = maxVal;
            } else {
                maxVal = rightMaxArray[i];
            }
        }

        let maxProfit = 0;
        for (let i = 0; i < prices.length; i += 1) {
            const profit = rightMaxArray[i] - prices[i];
            if (maxProfit < profit) {
                maxProfit = profit;
            }
        }
        
        return maxProfit;
        
    }
}
