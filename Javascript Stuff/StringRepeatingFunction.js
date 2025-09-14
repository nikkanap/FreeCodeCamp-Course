function repeatStringNumTimes(str, num) {
  if(num <= 0)
    return "";
  
  // else proceed here
  let repeatedString = "";
  for(let i = 0; i < num; i++){
    repeatedString += str;
  }
  return repeatedString;

}