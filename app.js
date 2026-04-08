// let button=document.createElement("button");
// let input=document.createElement("input");
// button.innerText="click me";
// document.querySelector("body").append(input);
// document.querySelector("body").append(button);
// button.setAttribute("id","btn");
// input.setAttribute("placeholder","username");

let btns=document.querySelectorAll("button");
// console.dir(btn);
// btn.onmouseenter=function(){
// console.log("you entered a btn");
// }

// // btn.onclick=sayhello;
// btn.addEventListener("click",sayhello(){
    
    
// });

for(btn of btns){
    btn.addEventListener("click",sayhello);
    btn.addEventListener("click",sayname);
    
}
function sayhello(){
    console.log("hello");
}
function sayname(){
    alert("Apna college");
}