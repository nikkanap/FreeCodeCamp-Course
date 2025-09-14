function chunkArrayInGroups(arr, num){
  let doubleArr = [];
  let smallerArr = []; 
  let j = 0;
  for(const i of arr){// set up an empty 1D array
    console.log(`"${i}"`);
    console.log(j);
    if(j < num){ // if the j is less than num
      smallerArr.push(i);
      if(j == num-1){
        doubleArr.push(smallerArr);
        smallerArr = [];
        j = 0;
      } else {
        j++;
      }
    } 
  }

  
  if(arr.length % num != 0)
    doubleArr.push(smallerArr);
  return doubleArr;
}

console.log(chunkArrayInGroups([0, 1, 2, 3, 4, 5], 4));