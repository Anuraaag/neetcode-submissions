class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {

        const prefixArray = [];
        const suffixArray = [];
        const productArray = [];
        const len = nums.length;

        // preparing prefix array
        let product = 1;
        prefixArray[0] = product;
        for (let i = 1; i < len; i += 1) {
            product *= nums[i-1];
            prefixArray[i] = product;
        }

        // preparing suffix array
        product = 1;
        suffixArray[len-1] = product;
        for (let i = len-2; i >= 0; i -= 1) {
            product *= nums[i+1];
            suffixArray[i] = product;
        }       

        // final array
        for (let i = 0; i < len; i += 1) {
            const product = prefixArray[i] * suffixArray[i];
            productArray.push(product);
        }

        return productArray;
    }
}
