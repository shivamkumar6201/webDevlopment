let n =5;
if (n>0){
    console.log("positive")
}
else{
    console.log("negative")
}
    let age = 20;
    if (age>20){
    console.log  (" elegiable to vote")
    }
    else{
        console.log("not eligiable to vote")
    }
    let marks =93;
    if(marks>90){
        console.log("a")
    }
    if(marks>75){
        console.log("b")
    }
    if(marks>50){
        console.log("c")
    }
    else{
        console.log("fail")
    }
   let a=5,
   b=6
   console.log(a>2||b<3);
   let data;
   let name ="shivam";
   if(name){
    data=name;
}
else{
    data ="N/A";
}
console.log(data);

 let data;
   let name ="";
   if(name){
    data=name;
}
else{
    data ="N/A";
}
console.log(data);

 let data;
   let name ="shivam";
//    if(name){
//     data=name;
// }
// else{
//     data ="N/A";

// }
data = name||"N/A";
console.log(data);
let choice = 1;
switch(choice){
    case 1:{
        console.log("tea");
        break;
    }
     case 2:{
        console.log("coffee");
        break;
    }
     case 3:{
        console.log("lassi");
        break;
    }
     case 4:{
        console.log("tea");
        break;
    }
}