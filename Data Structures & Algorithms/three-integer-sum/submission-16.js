class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        const triplets = [];
        const tripletKeys = [];
        const numbers = [...nums].sort((a,b) => a-b);


        for (let k = 0; k < numbers.length; k += 1) {

            const newArray = [...numbers];
            newArray.splice(k, 1);
            let i = 0, j = newArray.length-1;

            while (i !== j) {
                const sum = numbers[k] + newArray[i] + newArray[j];
                if (sum === 0) {
                    const key = ([numbers[k], newArray[i], newArray[j]])
                    .sort((a, b) => a-b).join('_');
                    if (!tripletKeys.includes(key)) {
                        tripletKeys.push(key);
                        triplets.push([numbers[k], newArray[i], newArray[j]]);
                    }

                    i += 1;
                    j -= 1;

                    if (j < i) {
                        break;
                    }
                    
                } else {

                    if (sum < 0) {
                        i += 1;
                    } else {
                        j -= 1;
                    }
                }
            }
        }

        console.log('tripletKeys: ', tripletKeys);
        // [[-3,0,3],[-2,0,2],[-1,-1,2],[-1,0,1]]

        return triplets;
    }
}

