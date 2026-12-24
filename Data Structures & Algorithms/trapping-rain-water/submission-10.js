class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(height) {

        let l = 0;
        let k = height.length;

        while (height[l] <= height[l+1]) {
            l += 1;
        }

        while (height[k-1] <= height[k-2]) {
            k -= 1;
        }

        const workArray = height.slice(l, k-1);
        let maxHeight = 0;
        let amount = 0;
        for (let i = 0; i < workArray.length-1; i += 1) {

            if (maxHeight <= workArray[i]) {

                const leftoverArray = [...workArray].splice(i+1);
                if (leftoverArray.some(h => h >= workArray[i])) {
                    maxHeight = workArray[i];
                } else {
                    maxHeight = Math.max(...leftoverArray);
                }
            }

            if (maxHeight - workArray[i+1] > 0) {
                const capacity = maxHeight - workArray[i+1];
                amount += capacity;
            }
        }

        return amount;
    }
}

