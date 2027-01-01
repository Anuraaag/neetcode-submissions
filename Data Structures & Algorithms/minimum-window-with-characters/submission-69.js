class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        const checkChars = t.split("");
        const freqMap = new Map();
        let stringCopy = s;
        let minString = "";

        if (
            !checkChars.every((char) => {
                const result = stringCopy.includes(char);
                stringCopy = stringCopy.replace(char, "");
                freqMap.set(char, (freqMap.get(char) || 0) + 1);
                return result;
            })
        ) {
            return minString;
        }

        const substringMap = new Map();
        const hashMap = new Map();        

        for (let bigIndex = 0; bigIndex < s.length; bigIndex += 1) {
            const char = s[bigIndex];
            
            const freqMapCopy = new Map(freqMap);
            let smallIndex = 0;
            while (
                (
                    checkChars[smallIndex] !== char || 
                    freqMapCopy.get(checkChars[smallIndex]) < freqMap.get(checkChars[smallIndex])
                ) && 
                smallIndex < checkChars.length 
            ) {
                smallIndex += 1;
            }

            if (checkChars[smallIndex] === char) {
                freqMapCopy.set(char, freqMapCopy.get(char) - 1);
                substringMap.set(smallIndex, bigIndex);
                hashMap.set(bigIndex, char);
                s = s.replace(char, "#");
            
                if (checkChars.length === substringMap.size) {
                    minString = this.getMinString(s, substringMap, minString, hashMap);            
                }
            }
        }

        return minString;
    }


    getMinString(s, substringMap, minString, hashMap) {
        let maxIndex = 0;
        let minIndex = s.length - 1;
        for (const [_, value] of substringMap) {
            if (value < minIndex) {
                minIndex = value;
            }
            if (value > maxIndex) {
                maxIndex = value;
            }
        }

        const originalString = s
            .split("")
            .map((c, idx) => (c === "#" ? hashMap.get(idx) : c))
            .join("");
        
        if (minString.length === 0 || (maxIndex - minIndex + 1 < minString.length)) {
            return originalString.slice(minIndex, maxIndex + 1);
        } else {
            return minString;
        }
    }
}
