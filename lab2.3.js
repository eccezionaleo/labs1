function countCharacters(s) {
  const freqMap = {};
  for (let char of s) {
    freqMap[char] = (freqMap[char] || 0) + 1;
  }
  return freqMap;
}
