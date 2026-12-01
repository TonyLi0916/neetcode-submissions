class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        const word = s.toLowerCase()
                        .split("")
                        .filter(char => (char >= "a" && char <= "z") || (char >= "0" && char <= "9"))
                        .join("");

        let left = 0;
        let right = word.length - 1;

        while(left < right) {
            if (word[left] === word[right]) {
                left++;
                right--;
            }
            else {
                return false;
            }
        }
        return true;
    }
}