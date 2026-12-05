var a=Number(prompt("enter first number:"));
var b=Number(prompt("enter second number:"));
document.writeln(`value of A before swap is:${a}<br>
                  value of B before swap is:${b}<br>`);

//Logic 1:-
// var temp=a;
// a=b;
// b=temp;

//Logic 2:-
a=a+b;
b=a-b;
a=a-b;
document.writeln(`value of A after swap is:${a}<br>
                   value of B after swap is:${b}<br>`);