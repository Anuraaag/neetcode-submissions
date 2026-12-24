class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {

        while (height[0] < height[1]) {
            height.splice(0, 1);
        }

        while (height[height.length-1] < height[height.length-2]) {
            height.splice(height.length-1, 1);
        }

        let maxHeight = 0;
        let amount = 0;
        for (let i = 0; i < height.length-1; i += 1) {

            if (maxHeight < height[i]) {
                maxHeight = height[i];
            }

            if (maxHeight - height[i+1] > 0) {
                const capacity = maxHeight - height[i+1];
                amount += capacity;
            }
        }

        return amount;
    }
}
