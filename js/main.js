
function calculate(){
let d=document.getElementById("distance").value;

if(d===""||d<=0){
alert("Enter valid distance");
return;
}

let fare=d*300;
document.getElementById("result").innerText="Fare = "+fare+" RWF";
}

document.getElementById("darkBtn").onclick=()=>{
document.body.classList.toggle("dark");
}

document.getElementById("year").innerText=
"© "+new Date().getFullYear()+" Ishimwe Kevin";

document.getElementById("form").onsubmit=e=>{
e.preventDefault();
alert("Message Sent Successfully!");
}
