// let btn=document.querySelector("button");
// btn.addEventListener("click",function(){
//     console.log("buttn clicked");
// });
// let inp=document.querySelector("input");
// inp.addEventListener("keydown",function(){
//     console.log("key is pressed");
// });
let form=document.querySelector("form");
form.addEventListener("submit",function(event){
    event.preventDefault();
    
    let inp=document.querySelector("input");
    console.log(inp.value);
});
