class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = new Map();
        
        for (let i = 0; i < nums.length; i++) {
            
            let current = map.get(nums[i]) || 0;

            map.set(nums[i], current + 1);
        }

        const sortedArray = [...map.entries()].sort((a, b) => b[1] - a[1]);
        let answer = [];

        for (let i = 0; i < k; i++) {
            answer.push(sortedArray[i][0]);
        }
        return answer;
    }
}