/*
//Price
apple_1kg=100;
total=apple_1kg*5;
console.log("5kg apple price :"+total);

//arthimetic operators
f= 10;
s= 20;
t=f+s;
console.log("====================");
console.log("Arithmetic operation")
console.log("====================");
console.log("Additon :")
console.log(f+"+"+s+"="+t);
t=s-f;
console.log("Subtraction :")
console.log(s+"-"+f+"="+t);
t=f*s;
console.log("Multiplication :")
console.log(f+"*"+s+"="+t);
t=s/f;
console.log("Division :")
console.log(s+"/"+f+"="+t);
t=s%3;
console.log("Modulo Division :")
console.log(s+"%"+"3"+"="+t);



//Increement & Decreement operator
console.log("====================");
a=10;
console.log("Pre-decreement :");
console.log("====================");
console.log("a="+a);
b=--a;
console.log("b="+b);
console.log("a="+a);
console.log("====================");
console.log("Post-decreement :");
console.log("====================");
console.log("a="+a);
b=a--;
console.log("b="+b);
console.log("a="+a);

a=1000;
b=10;
c=b++;
b=a;
console.log(a);
console.log(c);
console.log(b);

d=10>5
console.log(d);

d=10<5
console.log(d);


//functions
console.log("====================");
console.log("  Basic functions")
console.log("====================");


//f1
function myfunction(){
    console.log("Welcome to javascript");
}
myfunction();
//f2
function add(a,b){
    console.log("Adddition :",a,"+",b,"=",a+b);
}
add(10,20);

//f3
function name(){
    return "Ram";
}
let sname=name();
console.log("Username :",sname);
//f4
function add(a,b){
    return a+b;
}
let a=10;
let b=20;
let r=add(a,b);
console.log("Adddition :",a,"+",b,"=",r);
//f5
function validate(age){
    if(age>=18){
        console.log("Eligible for voting");
    }
    else{
        console.log("Not eligible for voting");
    }
}
validate(15);

//f6
function validate(age){
    if(age>=18){
        return "Eligible for voting";
    }
    else{
        return "Not eligible for voting";
    }
}
val=validate(15);
console.log(val);
console.log("====================");

//DATA TYPE
console.log("====================");
console.log("     DATA TYPE")
console.log("====================");

console.log(typeof("Ram"));

console.log(typeof(10));

console.log(typeof(10.58));

console.log(typeof("Welcome  back"));

console.log("====================");

let t=50;
if(t>30)
{
    console.log("It's a hot day");
}
else{
    console.log("It's pleasant day");
}
*/
console.log("====================");
console.log("Multiplication Table")
console.log("====================");
let mn=8;
for(let i=1;i<=10;i++)
{
    console.log(i,"*",mn,"=",i*mn);
}
console.log("====================");

/*
let m=95;
if(m>=65){
    console.log("A grade");
}
else if(m>=80){
    console.log("B grade");
}
else if(m>=75){
    console.log("C grade");
}
else{
    console.log("E grade");
}


let d={
    sname:"Ram",
    age:20,
    BG:"O+"
}
console.log(d);


//Array metods
console.log("====================");
console.log("   Array Methods")
console.log("====================");


let f=["banana","orange","apple","mango"]
console.log("Array elements :",f);
console.log("Type :",typeof(f));

console.log("Before pop :",f);
f.pop();
console.log("After pop :",f);

console.log("Before push :",f);
f.push("Jackfruit");
console.log("After push :",f);

console.log("Before shift :",f);
f.shift();
console.log("After shift :",f);

console.log("Before unshift :",f);
f.unshift("Kiwi");
console.log("After unshift :",f);

console.log("After using toString() method :",f.toString());

*/