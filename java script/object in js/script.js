function bulb1on(){
    document.getElementById("bulb1").style.backgroundColor="yellow";
}
function bulb1off(){
    document.getElementById("bulb1").style.backgroundColor="white";
}
function bulb1red(){
    document.getElementById("bulb1").style.backgroundColor="red";
}
function bulb1blue(){
    document.getElementById("bulb1").style.backgroundColor="blue";
}
function bulb1green(){
    document.getElementById("bulb1").style.backgroundColor="green";
}
document
.getElementById("bulb1color")
addEventListener("change", changebulbcolor);
function changebulbcolor(){
    const color = document.getElementById("bulb1color").value;
    document.getElementById("bulb1color").style.backgroundColor=color;
}
// function reset(){
//     window.location.reload
// }