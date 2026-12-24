class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {

        const len = heights.length;
        // let i = 0;
        // let j = len - 1;
        let maxArea = 0;

        // while (i != j) {
        //     let area = this.getArea(heights, i, j);

        //     if (maxArea < area) {
        //         maxArea = area;
        //     }


        // }

        // const keys = [];
        for (let i = 0; i < len; i += 1) {
            for (let j = 0; j < len; j += 1) {
                
                if (i !== j) {
                    // const key = [i, j].sort((a,b) => a-b).join("_");
                    let area = this.getArea(heights, i, j);
                    if (maxArea < area) {
                        maxArea = area;
                    }
                }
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
