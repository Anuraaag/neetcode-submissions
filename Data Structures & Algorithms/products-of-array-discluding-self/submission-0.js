class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {

        const prodArray = [];

        for (let i = 0; i < nums.length; i+=1) {
            const arr = [...nums];
            arr.splice(i, 1);
            const product = arr.reduce((acc, curr) => acc * curr, 1);
            console.log(product);
            prodArray.push(product);
        }

        return prodArray;
    }
}
