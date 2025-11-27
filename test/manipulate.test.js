const manipulate = require("../src/manipulate");

const { test, suite } = require("mocha");
const { assert } = require("chai");

suite("manipulate()", () => {
  test("should return empty output on empty input", () => {
    const result = manipulate("");
    assert.equal(result, "");
  });

  test("should return the same string when there are no M characters", () => {
    const result = manipulate("abc");
    assert.equal(result, "abc");
  });

  test("should duplicate the previous character for individual M characters inside the string", () => {
    const result = manipulate("aMbMc");
    assert.equal(result, "aabbc");
  });

  test("should not duplicate anything when Ms are at the beginning of the string", () => {
    const result = manipulate("Ma");
    assert.equal(result, "a");
  });

  test("should repeat the previous character for consecutive M characters inside the string", () => {
    const result = manipulate("aMMMb");
    assert.equal(result, "aaaab");
  });

  test("should delete posterior characters for individual N characters inside the string", () => {
    const result = manipulate("aNbNc");
    assert.equal(result, "a");
  });

  test("should do nothing when N is at the end of the string", () => {
    const result = manipulate("abN");
    assert.equal(result, "ab");
  });

  test("should delete one posterior character for consecutive N characters inside the string", () => {
    const result = manipulate("aNNbc");
    assert.equal(result, "ac");
  });

  test("should return an empty string on a M-and-N-only input", () => {
    const result = manipulate("MN");
    assert.equal(result, "");
  });

  test("should not duplicate N characters when processing M characters", () => {
    debugger;
    const result = manipulate("NMaa");
    assert.equal(result, "a");
  });

  test("should not delete M characters when processing N characters", () => {
    const result = manipulate("aNMb");
    assert.equal(result, "aa");
  }); 
});
