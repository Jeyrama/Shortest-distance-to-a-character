/*
Given a string s and a character c, return an array of integers representing the shortest distance from the current character in s to c.

Notes:
  All letters will be lowercase.
  If the string is empty, return an empty array.
  If the character is not present, return an empty array.

Examples:
  s = "lovecodewars"
  c = "e"
  result = [3, 2, 1, 0, 1, 2, 1, 0, 1, 2, 3, 4]

  s = "aaaabbbb"
  c = "b"
  result = [4, 3, 2, 1, 0, 0, 0, 0]

  s = ""
  c = "b"
  result = []

  s = "abcde"
  c = ""
  result = []
*/


// Solution

function shortesttoChar(S,C) {
  let ret = []
  if (C != '') {
    for (let i = 0, len = S.length; i < len; i++) {
      let f = S.substring(i).indexOf(C);
      let b = S.substring(0,i).lastIndexOf(C);
      let x = f >= 0 & b >= 0 ? Math.min(f,i-b) : f >= 0 ? f : b >= 0 ? i-b : -1;
      if (x >= 0) ret.push(x)
    }
  }
  return ret
}

// or

function shortesttoChar(s,c){
  let m = s.split``.reduce((a,e,i)=>e==c?a.concat(i):a,[]);
  return m.length?[...s].map((_,i)=>Math.min(...m.map(x=>Math.abs(x-i)))):[];
}