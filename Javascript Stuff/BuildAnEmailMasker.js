function maskEmail(email) {
  let index = email.indexOf('@')-1;
  const stringToMask = email.slice(1,index);

  const asterisk = "*";
  const maskedString = asterisk.repeat(index-1);
  email = email.replace(stringToMask, maskedString);
  return email;
}

let email = "apple.pie@example.com";
console.log(maskEmail(email));
