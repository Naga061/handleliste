const navnFelt= document.getElementById("navn");
const liste= document.getElementById("liste");
const knapp= document.getElementById("knapp");
const boks= document.getElementById("teller");

let antall=0

knapp.addEventListener("click",function(){
    const li=document.createElement("li")
    li.textContent=navnFelt.value
    liste.appendChild(li)

    /// En ul liste for som teller antall varer
    antall+=1
    boks.textContent ="Antall varer :" + antall
    navnFelt.value=""
   
})