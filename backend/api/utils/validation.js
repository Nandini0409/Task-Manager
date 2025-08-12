const userInputValidation = (input)=>{
  const result = {
    isValid : true,
    error : ""
  }
  const emailRegex = /^\S+@\S+\.\S+$/
  const passwordRegex = /^\S{8,}$/
  if((input.email === "" || input.password === "")){
    result.isValid = false
    result.error = "email or password missing!"
  }
  else if(!emailRegex.test(input.email)){
    result.isValid = false
    result.error = "Invalid email format!"
  }
  else if(!passwordRegex.test(input.password)){
    result.isValid = false
    result.error = "Invalid password format!"
  }
  return result
}

module.exports = userInputValidation
