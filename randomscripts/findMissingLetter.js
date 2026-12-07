function fearNotLetter(str){
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  for (const i of alphabet.substring(alphabet.indexOf(str[0]),alphabet.indexOf(str[0])+str.length)) {
    if (!str.includes(i)){
    return i;
    }
  } 
}

//fearNotLetter("abce") -> "d"
