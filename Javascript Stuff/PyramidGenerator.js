function pyramid(str, num, bool){
  let finalString = "\n";
  for(let i = (bool == false) ? 1 : num; (bool == false) ? i <= num : i >= 1 ; (bool == false) ? i++ : i--){
    const pyramidString = str.repeat(i) + str.repeat(i-1) + "\n";
    const repeatSpace = " ".repeat(num - i);
    finalString += repeatSpace + pyramidString;
  }
  return finalString;
}
