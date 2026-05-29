let body=document.querySelector("body");
let heading=document.querySelector("h1");
let div=document.querySelector("div");
let mode="light";
let button=document.querySelector("#btn")
button.addEventListener("click",()=>{
    if(mode==="light"){
        body.style.backgroundColor="black";
        heading.style.color="white";
        div.style.borderColor="white";
        //console.log(mode);
        mode="dark";
    }
    else{
        body.style.backgroundColor="white";
        heading.style.color="black";
        div.style.borderColor="black";
        //console.log(mode);
        mode="light";
    }
})