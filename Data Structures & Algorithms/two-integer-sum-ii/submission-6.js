class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        const sumMap = new Map();
        const numLength = numbers.length;
        const maxChecks = (numLength*(numLength-1))/2;
        let count = 0;


        for (let i = 0; i < numbers.length; i += 1) {
            if (count === maxChecks) {
                return;
            }
            for (let j = 0; j < numbers.length; j += 1) {
                if (count === maxChecks) {
                    return;
                }
                if (!sumMap.has(`${i}${j}`) && !sumMap.has(`${j}${i}`) && i !== j) {
                    if (numbers[i] + numbers[j] === target) {
                        let fi = i < j ? i : j;
                        let si = i > j ? i : j; 
                        return [fi+1, si+1];
                    }
                    sumMap.set(`${i}${j}`, false);
                    count += 1;
                }
            }
        }
    }
}
