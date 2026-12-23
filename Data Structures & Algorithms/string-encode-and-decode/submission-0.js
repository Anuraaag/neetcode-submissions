class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        // return strs.reduce((acc, cur) => {
        //     acc = cur + #
        // }, '');
        return strs.join('#');
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        return str.split('#');
    }
}
