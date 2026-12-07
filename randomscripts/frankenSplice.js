function frankenSplice(insertArray, receiveArray, idx){
  let myArray = [...receiveArray];
  for (let i=0; i<insertArray.length; i++){
  myArray.splice(idx+i, 0, insertArray[i]);
  }
  return myArray;
}

console.log(frankenSplice([1, 2, 3], [4, 5], 1));
