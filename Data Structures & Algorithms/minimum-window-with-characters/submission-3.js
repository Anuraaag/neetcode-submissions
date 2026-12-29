class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {string}
     */
    minWindow(s, t) {
        const checkChars = t.split("");
        let stringCopy = s;
        if (!checkChars.every((char) => {
            const result = stringCopy.includes(char);
            stringCopy = stringCopy.replace(char, '');
            return result;
        })) {
            return "";
        }

        const substringMap = new Map();
        let minString = s;

        for (let i = 0; i < s.length; i += 1) {
            if (checkChars.includes(s[i])) {

                substringMap.set(s[i], i);

                if (checkChars.every((char) => substringMap.has(char))) {
                    minString = this.getMinString(s, substringMap, minString);
                }              
            }
        }

        return minString;
    }


    getMinString (s, substringMap, minString) {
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

        if ((maxIndex - minIndex + 1) < minString.length) {
            return s.slice(minIndex, maxIndex + 1);
        } else {
            return minString;
        }
    }

}
