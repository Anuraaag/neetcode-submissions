class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        const sumMap = new Map()

        for (let i = 0; i < numbers.length; i += 1) {
            for (let j = 0; j < numbers.length; j += 1) {
                if (i !== j) {

                    let fi = i < j ? i : j;
                    let si = i > j ? i : j; 

                    if (!sumMap.has(`${fi}${si}`)) {
                        if (numbers[fi] + numbers[si] === target) {
                            return [fi+1, si+1];
                        }
                        sumMap.set(`${fi}${si}`, false);
                    }
                }
            }
        }
    }
}
