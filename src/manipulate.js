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
      const leftChars = chars.slice(0, i);
      const lastValidChar = leftChars.findLast((c) => c !== "M" && c !== "N");
      if (!!lastValidChar) {
        result.splice(leftChars.lastIndexOf(lastValidChar), 0, lastValidChar);
      }
    }
  }
  return result.join("");
}

function handleN(str) {
  const result = [];
  const chars = str.split("");
  let i = 0;
  while (i < chars.length) {
    if (chars[i] !== "N") {
      result.push(chars[i]);
      i++;
    } else {
      const lastNIndex = chars.slice(i + 1).findIndex((c) => c === "N");
      if (lastNIndex !== -1) i = lastNIndex + 2;
      else i += 2;
    }
  }
  return result.join("");
}

module.exports = manipulate;
