const inputValidator = require('../utils/validation')

test("Sanity check", ()=>{
  expect(true).toBe(true);
});

const data1 = {email: "abc@def89com", password: "125678"}
const data2 = {email: "abc@def.com", password: "125678"}
const data3 = {email: "", password: "125678"}
const data4 = {email: "abcdef@ghi.com", password: "12dfsdf5678"}

test("user input validator should return invalid email format", ()=>{
  expect(inputValidator(data1).error).toBe("Invalid email format!")
})
test("user input validator should return invalid password format", ()=>{
  expect(inputValidator(data2).error).toBe("Invalid password format!")
})
test("user input validator should return missing info", ()=>{
  expect(inputValidator(data3).error).toBe("email or password missing!")
})
test("user input validator should return missing info", ()=>{
  expect(inputValidator(data4).isValid).toBe(true)
  expect(inputValidator(data4).error).toBe("")
})

