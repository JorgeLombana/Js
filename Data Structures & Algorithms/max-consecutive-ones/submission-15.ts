// first solution, no help 10/12/2026

class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let max = 0;
        let counter = 0;
        let n = nums.length;
        
        for (let i = 0; i < n; i++) {
            if (nums[i] === 1) {
                counter++;
                continue;
            }
            if (counter > max) {
                max = counter;
            }
            counter = 0;
        }

        if (counter > max) {
            max = counter;
        }

        return max;
    }
}
