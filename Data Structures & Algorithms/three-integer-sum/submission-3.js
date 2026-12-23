class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const pairKeys = [];
        const triplets = [];
        const tripletKeys = [];

        for (let i = 0; i < nums.length; i += 1) {
            for (let j = 0; j < nums.length; j += 1) {
                if (i !== j) {
                    const key = [i, j].sort((a,b) => a-b).join('-');
                    if (!pairKeys.includes(key)) {
                        pairKeys.push(key)
                    }
                }
            }
        }

        pairKeys.forEach(pairKey => {
            nums.forEach((num3, index) => {
                const indices = pairKey.split('-').map(e => Number(e));
                const num1 = nums[indices[0]];
                const num2 = nums[indices[1]];

                if (!indices.includes(index) && (num1 + num2 + num3 === 0)) {
                    const triplet = [num1, num2, num3]
                    .sort((a,b) => a-b);
                    const tripletKey = triplet.join('-');
                    if (!tripletKeys.includes(tripletKey)) {
                        tripletKeys.push(tripletKey);
                        triplets.push(triplet);
                    }
                }
            });
        })

        return triplets;

    }
}

