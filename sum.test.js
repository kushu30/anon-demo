const sum = require("./sum")

test("incorrect expected output", () => {
  expect(sum(3,3)).toBe(20)
})
