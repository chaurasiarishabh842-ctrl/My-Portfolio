function showMessage() {
    alert("Welcome to my portfolio!");
}
function toggleDarkMode(){
    document.body.classList.toggle("dark");
}
function showMessage() {
    alert("Welcome to my portfolio!");
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

const settings = document.querySelector(".settings");
const menu = document.querySelector(".menu");

settings.addEventListener("click", () => {
    menu.classList.toggle("show");
});
function showSkill(id){

    let details = document.querySelectorAll('.details');

    details.forEach(function(item){
        item.style.display = "none";
    });

    document.getElementById(id).style.display = "block";
}