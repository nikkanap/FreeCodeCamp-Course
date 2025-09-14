function largestOfAll(arrayOfArray){
  let biggestValue = (-10) ** 9;
  let biggestArray = [];
  for(const array of arrayOfArray){
    for(const num of array){
      if(num > biggestValue){
        biggestValue = num;
      } 
    }
    biggestArray.push(biggestValue);
    biggestValue = (-10) ** 9;
  }  
  return biggestArray;
}

console.log(largestOfAll([[17, 23, 25, 12], [25, 7, 34, 48], [4, -10, 18, 21], [-72, -3, -17, -10]]));