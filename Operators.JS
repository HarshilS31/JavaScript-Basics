let x=10;
let y=20;
let c="100"
let d=100
//Type Conversion
let a=Number(c)
console.log(typeof a)

// == vs ===
console.log(c==d)//True(y gets type converted to Number for Comparision) !!!
console.log(c===d)//False(Type and Value both gets checked)!
let s="1221s"
let s2=Number(s)
console.log(s2)//NaN!
console.log(typeof(s2))//number
let num=12
let str=String(num)
console.log(typeof(str))
console.log(Number(true))//1
console.log(Number(false))//0
console.log(Number(null))//0
console.log(Number(undefined))//NaN
let num1=0.1;
let num2=0.3;
let num3=num1+num2;
console.log(num3==0.4);
console.log(num3);
console.log(null==undefined)//true!
//beacause in Js,null is loosely equal to Undefined!
//but if I do like:
console.log(null===undefined)//false!


//for operators like <,>,>=,<= null->0
console.log(0>=null);//true
console.log(0<null);//false
console.log(null<=undefined)//false
console.log("Hello">"Bello")//Compares LexoGraphically







  