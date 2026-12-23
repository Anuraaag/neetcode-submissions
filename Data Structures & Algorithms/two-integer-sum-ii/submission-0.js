class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        for (let i = 0; i < numbers.length-1; i += 1) {
            if (numbers[i] + numbers[i+1] === target) {
                return [i+1, i+2]
            }
        }
    }
}
