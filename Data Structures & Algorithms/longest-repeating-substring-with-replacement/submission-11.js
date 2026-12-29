class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s, k) {
        
        if (!s || !s.length) {
            return 0;
        } 
        
        let maxCount = 0;
        let chars = [...new Set(s.split(''))];
        for (let x = 0; x < chars.length; x += 1) {

            const char = chars[x];
            let count = 0;
            let usedK = 0
            let kIndices = [];
            for (let i = 0; i < s.length; i += 1) {

                if (char === s[i]) {
                    count += 1;
                } else {

                    if (usedK < k) {
                        kIndices[usedK] = i;
                        usedK += 1;
                        count += 1;
                    } else if (kIndices.length) {
                        const firstIndex = kIndices.shift();
                        count = i - firstIndex;
                        kIndices[usedK - 1] = i;
                    } else {
                        count = 0;
                    }
                }

                if (count > maxCount) {
                    maxCount = count;
                }   
            }
        }

        return maxCount;
    }
}

