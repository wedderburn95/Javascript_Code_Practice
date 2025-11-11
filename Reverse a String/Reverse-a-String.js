function reverse(word) {
  return word.split("").reverse().join("");
}

const originalWord = "Hello";
const reversedWord = reverse(originalWord);
console.log(reversedWord);
