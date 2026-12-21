class Solution {

    isAnagram(str1, str2) {
        let s1 = str1;
        let s2 = str2;

        if (s1.length !== s2.length) {
            return false;
        }

        while (s1.length) {
            const char = s1[0];
            s1 = s1.replaceAll(char, "");
            s2 = s2.replaceAll(char, "");

            if (s1.length !== s2.length) {
                return false;
            }
        }
        return true;
    }

    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        const aggArray = [];
        const strings = [...strs];

        while (strings.length) {
            const pivotItem = strings[0];
            const subArray = [pivotItem];
            strings.splice(0, 1);

            while (strings.includes(pivotItem)) {
                const repeatIndex = strings.findIndex(str => str === pivotItem);
                subArray.push(strings[repeatIndex]);
                strings.splice(repeatIndex, 1);
            }

            let index = 0;

            while (index < strings.length) {

                const checkElement = strings[index];
                if (this.isAnagram(pivotItem, checkElement)) {
                    subArray.push(checkElement);
                    strings.splice(index, 1);

                    // handling redundant values
                    while (strings.includes(checkElement)) {
                        const repeatIndex = strings.findIndex(str => str === checkElement);
                        subArray.push(strings[repeatIndex]);
                        strings.splice(repeatIndex, 1);
                    }


                } else {
                    index += 1;
                }
            }

            aggArray.push(subArray);
        }

        return aggArray;
    }


}
