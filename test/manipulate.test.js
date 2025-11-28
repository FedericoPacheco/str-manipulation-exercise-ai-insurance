const manipulate = require("../src/manipulate");

const { test, suite } = require("mocha");
const { assert } = require("chai");

suite("manipulate()", () => {
  test("should return empty output on empty input", () => {
    const result = manipulate("");
    assert.equal(result, "");
  });

  test("should return an empty output on a M-and-N-only input", () => {
    const result = manipulate("MN");
    assert.equal(result, "");
  });

  test("should return the input as output when there are no M or N characters", () => {
    const result = manipulate("abc");
    assert.equal(result, "abc");
  });

  test("should duplicate the previous character for individual M characters inside the input", () => {
    const result = manipulate("aMbMc");
    assert.equal(result, "aabbc");
  });

  test("should not duplicate when there's an M at the beginning of the input", () => {
    const result = manipulate("Ma");
    assert.equal(result, "a");
  });

  test("should repeat the previous character for consecutive M characters inside the input", () => {
    const result = manipulate("aMMMb");
    assert.equal(result, "aaaab");
  });

  test("should delete posterior characters for individual N characters inside the input", () => {
    const result = manipulate("aNbNc");
    assert.equal(result, "a");
  });

  test("should not delete when there's an N at the end of the input", () => {
    const result = manipulate("abN");
    assert.equal(result, "ab");
  });

  test("should delete one posterior character for consecutive N characters inside the input", () => {
    const result = manipulate("aNNbc");
    assert.equal(result, "ac");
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
