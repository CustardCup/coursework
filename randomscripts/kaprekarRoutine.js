// freeCodeCamp Daily Challenge: July 4, 2026

function kaprekar(n) {
  let diff = 0;
  let count = 0;
  while (!(diff==6174)){
    const small = parseInt(n.toString().split("").sort().join(""));
    const big = parseInt(n.toString().split("").sort().reverse().join(""));
    diff = big-small
    n = diff
    count++
  }
  return count;
}
