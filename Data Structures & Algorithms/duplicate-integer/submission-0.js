class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        for (let i = 0; i < nums.length; i += 1) {
            let subArray = nums.filter(num => num === nums[i]);
            if (subArray.length > 1) {
                return true;
            }
        }
        return false;
    }
}
