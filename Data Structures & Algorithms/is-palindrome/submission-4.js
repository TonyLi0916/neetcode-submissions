class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const clean = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase();
        const reverse = clean.split("").reverse().join("");

        return clean === reverse;
    }
}
