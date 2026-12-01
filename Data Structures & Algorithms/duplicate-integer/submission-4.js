class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let array = new Set();
        for (let i of nums) {
            if (array.has(i)) {
                return true;
            }
            array.add(i);
        }
           return false;
    }
}
