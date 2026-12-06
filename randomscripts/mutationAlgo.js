// Checks if each letter from the one string is present at least once in another.

function mutation(array){
  let sum=0
  for (let letter of array[1].toLowerCase()){
    if (array[0].toLowerCase().includes(letter))
    sum+=1
  }
  return Boolean(sum==array[1].length);
}
