


function sumOfCubes(nums) {
  return nums.reduce((sum, num) => sum + Math.pow(num, 3), 0);
}

// Test cases
console.log(sumOfCubes([1, 5, 9])); // 855
console.log(sumOfCubes([3, 4, 5])); // 216
console.log(sumOfCubes([]));       // 0
