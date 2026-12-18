//iteration II solution
class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums: number[]): number {
        let response = 0,
            counter = 0;
        for (let num of nums) {
            counter = num === 1 ? counter + 1 : 0;
            response = Math.max(counter, response);
        }

        return response;
    }
}
