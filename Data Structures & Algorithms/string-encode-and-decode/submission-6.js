const del = '#_#'

class Solution {
    /**
     * @param {string[]} strs
     * @return {string}
     */
    encode(strs) {
        // return strs.reduce((acc, cur) => {
        //     acc = cur + #
        // }, '');
        return strs.map(s => (s === "") ? '""' : s).join(del);
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        console.log(del);
        console.log(str);
        return (str === del) ? [] : str.split(del);
    }
}
