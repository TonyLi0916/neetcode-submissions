class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length != t.length) {
            return false;
        }

        let sArray = s.split("");
        let tArray = t.split("");
        
        sArray.sort();
        tArray.sort();

        for (let i = 0; i < sArray.length; i++) {
            if (sArray[i] != tArray[i]) {
                return false;
            }
        }
        return true;
        

        

        

    }
}
