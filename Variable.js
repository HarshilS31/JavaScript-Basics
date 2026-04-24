//Variable naming
let x ="Hi";
let y="How are you?"
x="Yo";//OverWritten!
console.log(x,y);

const acc=90000000;
// acc=12222222;//cant be overWritten!
// console.log(acc);

// var a="abc";
// console.log(a) Old method

//DATA TYPES
//PRIMITIVE DATATYPES->Integer,string,character etc..
let a=3;
let b="Hello";
console.log(a,b);
let t =true;
let f =false;
console.log(5>3)
let variable;
console.log(variable)//Undefined 
let num=222222222222222222222222222n;//n at end denotes bigInt!
console.log(num*num);
let n=null;
 
const id1=Symbol('id');
const id2=Symbol('id');
console.log(id1!=id2)

let arr=[5,6,7,8,9,"Hello",true]//Can store Multiple DATATYPES!
console.log(arr[1])
let obj = {name:"abc",RollNo:"12",age:"18"}//This is an Object(Like Dicts in Python)


function hello(){
    console.log("Hello");
}
hello() 
//to check DataType
console.log(typeof arr);//Will Give "Object" here!!!
console.log(typeof hello);
 //NOTE:Primitive Data Types are Immutable in JS!
 //means if we change a variable a new memory location will be assigned to it,the previous one wont be changed
 s1="Hello";
 s1[1]='a';// this will not happen,the string will not change!
 //Non Primitive DATA TYPES are mutable!(arr,function,obj)
 let arr2=[1,2,3,4,5,6,7,8,9]
 arr2.push(10)//valid !
 console.log(arr2)
 arr2[8]=90;
 console.log(arr2);
 obj.name='def';
 console.log(obj.name);
 let obj2=obj;
 obj2.name="ghi";
 //Would Obj name change now??
 console.log(obj);
 




//NON PRIMITIVE DATATYPES->Array,Object,Function etc..