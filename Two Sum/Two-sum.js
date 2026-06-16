function twoSum(nums, target) {
  if (!Array.isArray || nums.length < 2) {
    return null;
  }

  const numMap = new Map();

  for (let i = 0; i < nums.length; i++) {
    const currentNum = nums[i];
    const complement = target - currentNum;

    if (numMap.has(complement)) {
      return [numMap.get(complement), i];
    }
    numMap.set(currentNum, i);
  }

  // Explicitly signal: no solution
  return null;
  //return []; Purpose: Fallback if no pair exists. But returning [] is weaker. It doesn't show the error.
}

const nums = [2, 7, 11, 15];
const target = 9;
const result = twoSum(nums, target);
console.log(result);
