class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        if (s.length !== t.length) {
            return false;
        }

        let s1 = s;
        let s2 = t;

        while (s1.length) {
            
            let char = s1[0];

            s1 = s1.replaceAll(char, '');
            s2 = s2.replaceAll(char, '');

            if (s1.length !== s2.length) {
                return false;
            }
        }

        return true;
    }
}
