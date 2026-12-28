class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {

        const substringMap = new Map();

        for (let i = 0; i < s.length; i += 1) {
            for (let j = i; j < s.length; j += 1) {
                const substring = s.slice(i, j+1);
                const uniqueCharString = [...new Set(substring.split(''))].join('');

                // console.log('substring: ', substring);
                // console.log('uniqueCharString: ', uniqueCharString);

                if (substring === uniqueCharString) {
                    if (!substringMap.has(substring)) {
                        substringMap.set(substring, 1);
                    } else {
                        const updatedCount = substringMap.get(substring) + 1;
                        substringMap.set(substring, updatedCount);
                    }                    
                }
            }
        }

        // console.log("substringMap: ", substringMap);

        const mostRepeatingString = [...substringMap].sort((a,b) => b[0].length-a[0].length)[0];
        const longestLength = mostRepeatingString ? mostRepeatingString[0].length : 0;
        // console.log("mostRepeatingString: ", mostRepeatingString);
        return longestLength;
    }
}
