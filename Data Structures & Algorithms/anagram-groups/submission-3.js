class Solution {

    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const stringMap = new Map();
        strs.forEach(string => {
            const key = string.split('').sort().join('');
            
            if (!stringMap.has(key)) {
                stringMap.set(key, []);
            }
            
            stringMap.get(key).push(string)
        });

        return Array.from(stringMap.values());
    }

}
