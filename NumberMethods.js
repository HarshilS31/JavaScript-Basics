let a =3.444444
console.log(a.toFixed(2))//Upto 2 decimal places,"a" wont be changed a new copy of a will be made as numbers are immutable in JS
console.log(typeof a.toFixed(2))//String
console.log(a.toPrecision(4))//Total 4 digits
b=a.toString()//will typecast a into String
console.log(typeof(b))

let c = new Number(20)//Quite Unecessary!
console.log(typeof(c));//object!

//Math function
console.log(Math.abs(-1));
console.log(Math.PI)
console.log(Math.LN2)//ln2
console.log(Math.ceil(2.999));
console.log(Math.floor(2.99999999))
console.log(Math.max(12,23,564,245));
console.log(Math.random());//Range:[0,1)
console.log(Math.random()*10);//for range:[0,10)
console.log((Math.random()*10)+1);//for range:[0,10)

