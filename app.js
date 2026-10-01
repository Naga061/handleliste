const navnFelt= document.getElementById("navn");
const liste= document.getElementById("liste");
const knapp= document.getElementById("knapp");
const boks= document.getElementById("teller");

let antall=0

knapp.addEventListener("click",function(){
    const li=document.createElement("li")
    const handleliste = [{vare:navnFelt.value}]
    antall+=1
    li.textContent=navnFelt.value
    liste.appendChild(li)
    const slett = document.createElement("button");
    slett.textContent="slett"
    navnFelt.value=""

    for (let i =0; i < handleliste.length; i++){
         
        slett.addEventListener("click", function(){
        li.remove()
        antall-=1
        boks.textContent ="Antall varer :" + antall
    })
    boks.textContent ="Antall varer :" + antall
   
    li.appendChild(slett)


    }
   
    console.log(handleliste)

   

    
   
})