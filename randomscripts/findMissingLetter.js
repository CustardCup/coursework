function fearNotLetter(str){
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  for (const i of alphabet.substring(alphabet.indexOf(str[0]),alphabet.indexOf(str[0])+str.length)) {
    if (!str.includes(i)){
    return i;
    }
  } 
}

//fearNotLetter("abce") -> "d"

// ChatGPT solution
function fearNotLetter(str){

  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  const startIndex = alphabet.indexOf(str[0]);

  for (let i=startIndex; i<startIndex + str.length; i++) {
    if (!str.includes(alphabet[i]))
    return alphabet[i];
  }
  return undefined;
}
