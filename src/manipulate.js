function manipulate(str) {
  const resultM = handleM(str);
  const resultN = handleN(resultM);
  return resultN;
}

function handleM(str) {
  const result = [];
  const chars = str.split("");
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] !== "M") result.push(chars[i]);
    else {
      const leftSubstr = chars.slice(0, i);
      const lastValidChar = leftSubstr.findLast((c) => c !== "M" && c !== "N");
      if (!!lastValidChar) {
        const lastValidCharIdx = leftSubstr.lastIndexOf(lastValidChar);
        result.splice(lastValidCharIdx, 0, lastValidChar);
      }
    }
  }
  return result.join("");
}

function handleN(str) {
  const result = [];
  const chars = str.split("");
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] !== "N") result.push(chars[i]);
    else {
      const lastNIndex = chars.slice(i + 1).findIndex((c) => c === "N");
      i = lastNIndex !== -1 ? lastNIndex + 1 : i + 1;
    }
  }
  return result.join("");
}

module.exports = manipulate;
