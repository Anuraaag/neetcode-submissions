class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {

        const prefixArray = [];
        const productArray = [];
        const len = nums.length;

        // preparing prefix array
        let product = 1;
        prefixArray[0] = product;
        for (let i = 1; i < len; i += 1) {
            product *= nums[i-1];
            prefixArray[i] = product;
        }

        // preparing suffix array and using it directly to create the final array
        product = 1;
        productArray[len-1] = product * prefixArray[len-1];
        for (let i = len-2; i >= 0; i -= 1) {
            product *= nums[i+1];
            productArray[i] = product * prefixArray[i];
        }       


        return productArray;
    }
}
