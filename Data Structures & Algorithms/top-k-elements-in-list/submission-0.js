class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const frequencyMap = new Map()
        for(const num of nums) {
            if(!frequencyMap.has(num)) {
                frequencyMap.set(num, 0)
            }
            frequencyMap.set(num, frequencyMap.get(num)+1)
        }
        return [...frequencyMap.entries()].sort((a,b)=>b[1]-a[1]).slice(0,k).map(([key]) =>key)
    }
}
