class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {

        const prefixMap = new Map();
        const suffixMap = new Map();
        const productArray = [];
        const len = nums.length;

        // preparing prefix array
        let product = 1;
        prefixMap.set(0, product);
        for (let i = 1; i < len; i += 1) {
            product *= nums[i-1];
            prefixMap.set(i, product);
        }

        // preparing suffix array
        product = 1;
        suffixMap.set(len-1, product);
        for (let i = len-2; i >= 0; i -= 1) {
            product *= nums[i+1];
            suffixMap.set(i, product);
        }       

        // final array
        for (let i = 0; i < len; i += 1) {
            const product = prefixMap.get(i)*suffixMap.get(i);
            productArray.push(product);
        }

        return productArray;
    }
}
