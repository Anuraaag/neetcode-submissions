class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    // checkInclusion(s1, s2) {
    //     const permutations = this.getPermutations(s1);
    //     return permutations.some(p => s2.includes(p));
    // }

    // getPermutations(string) {

    // }


    checkInclusion(s1, s2) {
        
        const loopUntil = s2.length - s1.length + 1;
        const checkString = s1.split('').sort().join('');

        for (let i = 0; i <= loopUntil; i += 1) {

            const subString = s2.slice(i, i + s1.length).split('').sort().join('');

            if (checkString === subString) {
                return true;
            }
        }

        return false;
    }

}
