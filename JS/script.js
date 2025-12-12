// Modal

let modal = document.getElementsByClassName('test');

let btn = document.getElementsByClassName('bttn');

let span = document.getElementsByClassName("close")[0];

btn.onclick = function() {
    modal.style.display = "block";
}

span.onclick = function() {
    modal.style.display = "none";
}

window.onclick = function(event){
    if(event.target == modal){
        modal.style.display = "none";
    }
}

// Seconde fonction ppur modal
// function openModal(title, description, price) {
//     document.getElementById('article_modal').style.display = 'flex';
//     document.getElementById('titre_modal').textContent = title;
//     document.getElementById('description_modal').textContent = description;
//     document.getElementById('prix_modal').textContent = price;
//     document.body.style.overflow = 'hidden';
// }
//fermeture du modal
// function closeModal() {
//     document.getElementById('article_modal').style.display = 'none';
//     document.body.style.overflow = 'auto';



// objet a faire pour les donnes en js et faire une card une fois en js
