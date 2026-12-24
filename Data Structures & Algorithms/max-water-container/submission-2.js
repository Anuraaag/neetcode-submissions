class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {

        const len = heights.length;
        let i = 0;
        let j = len - 1;
        let maxArea = 0;

        while (i != j) {
            let area = this.getArea(heights, i, j);
            if (maxArea < area) {
                maxArea = area;
            }

            if (heights[i] > heights[j]) {
                j -= 1;
            } else {
                // if heights[i] === heights[j], we can move either of them.
                // an area larger than ij, involving i or j is not possible mathematically.
                i += 1;
            }
        }


        return maxArea;
    }

    getArea(heights, i, j) {
        const l = j - i;
        const b = Math.min(heights[i], heights[j]);
        return l * b;
    }
}
