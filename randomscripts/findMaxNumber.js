function largestOfAll(array){
  let maxArray = [];
  for (let i = 0; i < array.length; i++) {
    let currentMax = array[i][0];
    for (let j = 0; j < array[i].length-1; j++){
      if (array[i][j+1]>currentMax) {
        currentMax = array[i][j+1];
      }
    } 
    maxArray.push(currentMax);
  }
  return maxArray;
}

console.log(largestOfAll([[13, 27, 18, 26], [4, 5, 1, 3], [32, 35, 37, 39], [1000, 1001, 857, 1]]));
