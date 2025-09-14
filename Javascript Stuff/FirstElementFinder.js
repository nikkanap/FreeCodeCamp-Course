function findElement(array, func){
  for(const value of array){
    const result = func(value);
    if(result)
      return value;
  }
}