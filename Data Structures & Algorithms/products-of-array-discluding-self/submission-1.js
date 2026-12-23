class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {

        const prodArray = [];
        const prodMap = new Map();

        for (let i = 0; i < nums.length; i+=1) {
            const arr = [...nums];
            arr.splice(i, 1);
            const product = arr.reduce((acc, curr) => {
                
                const key = `${acc}_${curr}`;
                if (!prodMap.has(key)) {
                    prodMap.set(key, acc * curr)
                }

                acc = prodMap.get(key);
                return acc;
            }, 1);
            console.log(product);
            prodArray.push(product);
        }

        return prodArray;
    }
}
