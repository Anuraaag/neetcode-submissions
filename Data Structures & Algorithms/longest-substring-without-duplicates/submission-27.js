class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {

        if (!s || !s.length) {
            return 0;
        }

        let count = 0;
        const charSet = new Set();
        let maxCount = 0;

        for (let i = s.length - 1; i >= 0; i -= 1) {
            if (charSet.has(s[i])) {

                while (s[i] !== s[i + count]) {
                    charSet.delete(s[i + count]);
                    count -= 1;
                }

            } else {
                count += 1;
                charSet.add(s[i]);
            }            

            if (count > maxCount) {
                maxCount = count;
            }
        }

        return maxCount;
    }
}
