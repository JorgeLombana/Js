// iteration I solution.

class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let response = 0;
        let max = 0;

        for (let num of nums) {
            if (num === 0) {
                max = Math.max(response, max);
                response = 0;
            } else {
                response++;
            }
        }

        return Math.max(response, max);
    }
}
