class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {

        const stringArray = s
        .split('')
        .filter(char => this.isAlnum(char))
        .map(char => char.toLowerCase());

        const str1 = stringArray.join('');
        const str2 = stringArray.reverse().join('');
        return str1 === str2;
    }

    isAlnum(str) {
        return /^[a-z0-9]+$/i.test(str);
    }
}
