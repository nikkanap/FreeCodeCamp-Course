function findLongestWordLength  (sentence) {
const trimmed = sentence.trim().split(/\s+/);
let length = 0;
for(const word of trimmed){
  if(word.length > length){
    length = word.length;
  }
}
return length;
}

console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog"));