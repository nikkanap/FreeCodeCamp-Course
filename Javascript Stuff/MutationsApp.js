function mutation(array) {
  const array0 = array[0].toLowerCase().split("");
  const array1 = array[1].toLowerCase().split("");

  console.log(array0);
  console.log(array1);

  let isMutated = true;
  for(const char1 of array1){
    // checking each char of array0
    if(!array0.includes(char1)){
      isMutated = false;
    }
  }
  return isMutated;
}

console.log(mutation(["hello", "neo"]));
