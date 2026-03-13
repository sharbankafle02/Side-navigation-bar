const p=document.querySelectorAll("p");
const backButton=document.getElementById("back-button");
const sideBar=document.querySelector(".navigation-container");
const mode=document.querySelector(".mode-container");
const modeButton=document.getElementById("mode-button");
const featureContainer=document.querySelector(".feature-container");
const featureP=featureContainer.querySelectorAll("p");
const featureI=featureContainer.querySelectorAll("i");
const modeIcon=document.getElementById("mode-icon");
const lightIcon=document.getElementById("light-icon");
backButton.addEventListener("click",()=>{
    sideBar.classList.toggle("collapse");
});
modeButton.addEventListener("click",()=>{
    if(modeButton.textContent=="Dark Mode"){
        document.body.style.backgroundColor="#111827";
        modeButton.textContent="Light Mode";
        document.body.style.color="white";
        p.forEach(word=>{
            word.style.color="white";
        });
        modeButton.style.color="white";
        modeIcon.className="fa-solid fa-sun";
        modeIcon.style.color="white";
        backButton.style.color="black";
    }
    else{
        modeButton.textContent="Dark Mode";
        document.body.style.backgroundColor="white";
        featureP.forEach(heading=>{
            heading.style.color="black";
        });
        featureI.forEach(icon=>{
            icon.style.color="black";
        });
        modeButton.style.color="black";
        modeIcon.className="fa-solid fa-moon";
        modeIcon.style.color="black";
    }
});
