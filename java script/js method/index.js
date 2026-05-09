let a= 20,b=30;
function sum(x,y){
 let z=x+y
    console.log(z)
    return z;
}
let abc = function(){
    console.log("hello world");
}
console.log(abc);
abc()


let add = function(a,b){
    return a+b;

};
console.log(add);
console.log(add(4,7));

const arrowfun = () =>{
    console.log("i am arrow function")

};

arrowfun();
const addarrow = (a,b) => a+b;
console.log(addarrow(5,6));