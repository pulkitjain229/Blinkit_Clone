// // post increement
// var a=10;
// console.log(a++);
// console.log(a);
// // pre incremeent
// var b=25;
// console.log(++b);
// console.log(b);
// // post decreement
// var c=27;
// console.log(c--);
// console.log(c);
// // pre decreement
// var d=87;
// console.log(--d);
// console.log(d); 

var a=10;
var b=a-- - a--;
var c=a-- - --a + b-- - b--;
console.log(a,b,c);