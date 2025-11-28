const transform = require("../src/transform");

const { test, suite } = require("mocha");
const { assert } = require("chai");

suite("transform()", () => {
  test("should return empty output on empty input", () => {
    const result = transform("");
    assert.equal(result, "");
  });

  test("should return an empty output on a M-and-N-only input", () => {
    const result = transform("MN");
    assert.equal(result, "");
  });

  test("should return the input as output when there are no M or N characters", () => {
    const result = transform("abc");
    assert.equal(result, "abc");
  });

  test("should duplicate the previous character for individual M characters inside the input", () => {
    const result = transform("aMbMc");
    assert.equal(result, "aabbc");
  });

  test("should not duplicate when there's an M at the beginning of the input", () => {
    const result = transform("Ma");
    assert.equal(result, "a");
  });

  test("should repeat the previous character for consecutive M characters inside the input", () => {
    const result = transform("aMMMb");
    assert.equal(result, "aaaab");
  });

  test("should delete posterior characters for individual N characters inside the input", () => {
    const result = transform("aNbNc");
    assert.equal(result, "a");
  });

  test("should not delete when there's an N at the end of the input", () => {
    const result = transform("abN");
    assert.equal(result, "ab");
  });

  test("should delete one posterior character for consecutive N characters inside the input", () => {
    const result = transform("aNNbc");
    assert.equal(result, "ac");
  });

  test("should not duplicate N characters when processing M characters", () => {
    debugger;
    const result = transform("NMaa");
    assert.equal(result, "a");
  });

  test("should not delete M characters when processing N characters", () => {
    const result = transform("aNMb");
    assert.equal(result, "aa");
  });
});
