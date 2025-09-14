function sumAll(arr){
  const firstNum = (arr[0] < arr[1]) ? arr[0] : arr[1];
  const secondNum = (arr[0] < arr[1]) ? arr[1] : arr[0];
  let sum = 0;
  for(let i = firstNum; i <= secondNum; i++){
    sum += i;
  }
  return sum;
}