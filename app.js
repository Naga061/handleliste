const navnFelt= document.getElementById("navn");
const liste= document.getElementById("liste");
const knapp= document.getElementById("knapp");



knapp.addEventListener("click",function(){
    
    const li= document.createElement("li");
    li.textContent=navnFelt.value;
    liste.appendChild(li)
    navnFelt.value=""
})