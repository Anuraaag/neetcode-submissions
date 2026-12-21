class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        const array = (nums || []).map(num => num < target);

        for (let i = 0; i < nums.length; i+=1) {
            for (let j = 0; j < nums.length; j+=1) {
                if (i !== j && nums[i] + nums[j] === target) {
                    return [i, j];
                }
            }    
        }
    }
}
