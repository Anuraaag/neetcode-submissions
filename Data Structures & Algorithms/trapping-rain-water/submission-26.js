class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {
        let k = height.length;
        while (height[k - 1] <= height[k - 2]) {
            k -= 1;
        }
        height.splice(k);

        const maxRightArray = [...height];
        let maxVal = maxRightArray[maxRightArray.length - 1];
        for (let l = maxRightArray.length - 2; l >= 0; l -= 1) {
            if (maxRightArray[l] < maxVal) {
                maxRightArray[l] = maxVal;
            }
            if (maxRightArray[l] > maxVal) {
                maxVal = maxRightArray[l];
            }
        }

        let maxHeight = 0;
        let amount = 0;
        for (let i = 0; i < height.length - 1; i += 1) {
            if (height[i] <= height[i + 1] && amount === 0) {
                continue;
            }

            if (maxHeight <= height[i]) {
                // const leftoverArray = [...height].splice(i + 1);
                // const maxInLeftoverArray = Math.max(...leftoverArray);
                // maxHeight = maxInLeftoverArray >= height[i] ? height[i] : maxInLeftoverArray;

                maxHeight = maxRightArray[i+1] >= height[i] ? height[i] : maxRightArray[i+1];

                
            }

            if (maxHeight - height[i + 1] > 0) {
                const capacity = maxHeight - height[i + 1];
                amount += capacity;
            }
        }

        return amount;
    }
}
