const bar = document.getElementById("bar");
const nav = document.getElementById("navbar");

if(bar){
    bar.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

document.addEventListener("click",(e)=>{

    if(
        !nav.contains(e.target) &&
        !bar.contains(e.target)
    ){
        nav.classList.remove("active");
    }

});