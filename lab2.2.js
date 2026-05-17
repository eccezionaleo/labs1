function safeModifyString(s, index, newChar) {
  if (index < 0 || index >= s.length) {
    return s;
  }
  return s.substring(0, index) + newChar + s.substring(index + 1);
}
