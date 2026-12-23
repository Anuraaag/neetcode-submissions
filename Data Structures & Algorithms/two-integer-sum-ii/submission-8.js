class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {

        const arrLen = numbers.length;
        let i = 0;
        let j = arrLen - 1;
        let sum = (i, j) => numbers[i] + numbers[j];

        while (sum(i,j) !== target) {
            if (sum(i,j) < target) {
                i += 1;
            } else {
                j -= 1;
            }
        }

        return [i+1, j+1];
    }
}
