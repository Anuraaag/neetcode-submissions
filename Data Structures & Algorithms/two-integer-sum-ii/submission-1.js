class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        for (let i = 0; i < numbers.length; i += 1) {
            for (let j = 0; j < numbers.length; j += 1) {
                if (i !== j && numbers[i] + numbers[j] === target) {
                    return (i < j) ? [i+1, j+1] : [j+1, i+1];
                }
            }
        }
    }
}
