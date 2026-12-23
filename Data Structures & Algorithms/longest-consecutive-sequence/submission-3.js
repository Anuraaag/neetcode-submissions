class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const uniqueElements = [...new Set(nums)];
        const sortedArray = uniqueElements.sort((a, b) => a-b);
        let count = 1;
        let maxLength = 1;

        console.log(sortedArray);
        if (!sortedArray.length) {
            return 0;
        }

        for (let i = 0; i < sortedArray.length; i += 1) {
            if (sortedArray[i+1] !== undefined) {

                if (sortedArray[i] + 1 === sortedArray[i+1]) {
                    count += 1;    
                } else {
                    if (count > maxLength) {
                        maxLength = count;
                    }
                    count = 1;
                }
            }
        }

        if (count > maxLength) {
            maxLength = count;
        }

        return maxLength;
        
    }
}
