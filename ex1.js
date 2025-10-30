
function reverseString(str) {
  return str.split('').reverse().join('');
}
console.log(reverseString("hello")); // Output: "olleh"
// --------------------------------------------------------------------------
function firstNonRepeatingChar(str) {
  const count = {};

  for (let char of str) {
    count[char] = (count[char] || 0) + 1;
  }

  for (let char of str) {
    if (count[char] === 1) return char;
  }

  return null;
}
// --------------------------------------------------------------------------
console.log(firstNonRepeatingChar("swiss"));
// --------------------------------------------------------------------------
function isEven(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log(isEven(5));
// --------------------------------------------------------------------------
function findLargest(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) max = num;
  }
  return max;
}
console.log(findLargest([3, 7, 2, 9, 5]))
// --------------------------------------------------------------------------
function countVowels(str) {
  const vowels = "aeiou";
  let count = 0;
  for (let char of str.toLowerCase()) {
    if (vowels.includes(char)) count++;
  }
  return count;
}
console.log(countVowels("hello world"))
// --------------------------------------------------------------------------
