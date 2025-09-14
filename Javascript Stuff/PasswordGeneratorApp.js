function generatePassword(len){
  const passChar = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()".slice("");
  const randomPass = [];
  for(let i = 0; i < len; i++){
    const randomNum = Math.floor(Math.random() * passChar.length);
    randomPass.push(passChar[randomNum]);
  }
  const finalPass = randomPass.join("");
  console.log(finalPass);
  return finalPass;
}
let password = generatePassword(10);
console.log("Generated password: " + password); 