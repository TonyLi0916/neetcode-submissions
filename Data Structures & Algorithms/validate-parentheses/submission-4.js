class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let open = "({[";
         
        let stack = [];

        if (s.length == 0) {
            return true;
        }
        if (s.length == 1) {
            return false;
        }
        for (let char of s) {
            if (open.includes(char)) {
                stack.push(char);
            }
            else {
                if (stack.length === 0) return false;
                    if (stack.at(-1) == "(" && char == ")") {
                        stack.pop();
                    }
                    else if (stack.at(-1) == "{" && char == "}") {
                        stack.pop();
                    }
                    else if (stack.at(-1) == "[" && char == "]") {
                        stack.pop();
                    }
                    else {
                        return false;
                    }
                
            }

        }
        return stack.length == 0;


    }
}
