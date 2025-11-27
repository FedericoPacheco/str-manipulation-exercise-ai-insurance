function manipulate(str) {
  let resultM = [];
  const chars = str.split("");
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] !== "M") resultM.push(chars[i]);
    else {
      // resultM.push(
      //   chars
      //     .slice(0, i)
      //     .reverse()
      //     .find((c) => c !== "M" && c !== "N") || ""
      // );
      const leftSubstr = chars.slice(0, i);
      const lastValidChar = leftSubstr.findLast((c) => c !== "M" && c !== "N");
      if (!!lastValidChar) {
        const lastValidCharIdx = leftSubstr.lastIndexOf(lastValidChar);
        resultM.splice(lastValidCharIdx, 0, lastValidChar);
      }
    }
  }

  let resultN = [];
  for (let i = 0; i < resultM.length; i++) {
    if (resultM[i] === "N") {
      const lastNIndex = resultM.slice(i + 1).findIndex((c) => c === "N");
      i = lastNIndex !== -1 ? lastNIndex + 1 : i + 1;
    } else resultN.push(resultM[i]);
  }

  return resultN.join("");
}

module.exports = manipulate;
