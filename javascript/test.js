//BASICS OF JAVASCRIPT:-

// console.log("hello ajay ji");
// console.log("how are you");
// document.writeln("hello world");

//VARIABLES IN JAVASCRIPT:-

// var a=20;
// var b=5.5;
// var c=266562322.5656565;
// var d=true;
// var e=false;
// var f='ducat';
// var g="world";
// var h=`ducat
//          education
//          nsp`;
// var i=true;
// console.log(a,typeof a);
// console.log(b,typeof b);
// console.log(c,typeof c);
// console.log(d,typeof d);
// console.log(f,typeof f);
// console.log(g,typeof g);
// console.log(e,typeof e);
// console.log(h,typeof h);
// console.log(i,typeof i);

//AREA OF A CIRCLE:-

// var r=54;
// var area=3.14*r*r;
// console.log(area);

//TAKING INPUT FROM USER:-

var p = Number(prompt("enter the principal"));
var r = Number(prompt("enter the rate"));
var t = Number(prompt("enter the time"));
var si = (p * r * t) / 100;
var total = p + si;
var emi = (total) / (t * 12);
document.writeln(`principal:${p}<br>
                   rate:${r}<br>
                   time:${t}<br>
                  Simple interest:${si}<br>
                  total amout:${total}<br>
                  emi:${emi}`);

