function frankenSplice(arr1, arr2, index){
  let newArray = [];
  newArray.push(...arr2);
  for(const value1 of arr1){
    newArray.splice(index, 0, value1);
    index++;
  }
   
  return newArray;
}

console.log(frankenSplice([1, 2, 3], [4, 5], 1));