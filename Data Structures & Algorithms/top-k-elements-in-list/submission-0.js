class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {

        const numberMap = new Map();        

        nums.forEach(num => {

            if (!numberMap.has(num)) {
                numberMap.set(num, 0);
            }

            numberMap.set(num, numberMap.get(num) + 1);
        });


        const sortedArray = [...numberMap.entries()].sort((a,b) => b[1] - a[1]);
        const slicedArray = sortedArray.slice(0, k);
        return slicedArray.map(array => array[0])
    }
}
