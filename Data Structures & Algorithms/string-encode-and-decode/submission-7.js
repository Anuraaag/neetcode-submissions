class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        return JSON.stringify({
            arr: strs
        });
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        return JSON.parse(str).arr;
    }
}
