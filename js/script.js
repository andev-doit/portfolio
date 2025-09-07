document.addEventListener("DOMContentLoaded", function(){
    const formulaire = document.querySelector("form");
    const boutonEnvoyer = document.querySelector('button [type="submit"]');
    formulaire.addEventListener('submit' , function(event){
        event.preventDefault();
        const prenom = document.getElementById('prenom').value.trim();
        const nom = document.getElementById('nom').value.trim();
        const projet = document.getElementById('projet').value.trim();
        const message = document.getElementById('message').value.trim();

        if(prenom && nom && projet && message){

        }
        else{
            alert("Remplissez tous les champs avant de continuer")
        }
        console.log("Prénom : " , prenom);
        console.log("Nom : " , nom);
        console.log("Votre projet : " , projet);
        console.log("Message : " , message);

        formulaire.reset();
    })
});
