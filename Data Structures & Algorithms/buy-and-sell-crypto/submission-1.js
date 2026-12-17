class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        // two pointers approach 
        let maximumProfit = 0;
        let l = 0;
        let r = 1;

        while (r < prices.length) {
            if (prices[r] - prices[l] > maximumProfit) {
                maximumProfit = prices[r] - prices[l];
            }
            else {
                if (prices[r] < prices[l]) {
                l = r;
                }
            }
            r += 1;            
        }

        return maximumProfit;
    }
}
