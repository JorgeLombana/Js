// brute force solution -
class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        const length = nums.length;
        let maxConsecutiveOnes = 0;
        
        for (let i = 0; i < length; i++) {
            let counter = 0;

            for (let j = i; j < length; j++) {
                if (nums[j] === 0) break;
                counter++;
            }

            maxConsecutiveOnes = Math.max(maxConsecutiveOnes, counter);
        }

        return maxConsecutiveOnes;
    }
}
