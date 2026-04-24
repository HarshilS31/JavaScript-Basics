//Generate a 4 digit OTP using Math.Random Function
let otp="";

for(let i=0;i<=3;i++) {
    let num=Math.floor(Math.random()*10)
    numStr=String(num);
    otp+=numStr;
}
console.log(otp);

//another method
console.log((Math.floor(Math.random()*(9999-1000+1)+1000)))