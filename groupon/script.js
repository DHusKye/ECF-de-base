const categorie = document.getElementById('btn-categorie');
const categorieBtn = document.getElementById('btn-categorie-2')

const categorieAll = document.getElementById('categorie-all');
const categorieAll2 = document.getElementById('categorie-all-2');

categorie.addEventListener("click", () => {
    console.log("click");
    categorieAll.classList.toggle('hidden');
});

categorieBtn.addEventListener("click", () => {
    console.log("click");
    categorieAll2.classList.toggle('hidden');
});





// innerhtml = "<div class=" hidden categorie " id="categorie-all-2">

//                     <div class="aside-gauche-categorie">
//                         <div>
//                             <a href=""> <h3>Cadeaux </h3> </a>
//                         </div>
//                         <div>
//                             <h3>A Proximité</h3>
//                         </div>
//                         <div>
//                             <h3>Shopping</h3>
//                         </div>
//                         <div>
//                             <h3>Hôtels & Voyages</h3>
//                         </div>
//                         <div>
//                             <h3>Code Promo</h3>
//                         </div>
//                         <div>
//                             <h3>Billeterie</h3>
//                         </div>
//                         <div>
//                             <h3>National</h3>
//                         </div>
//                     </div>
                    
//                     <div class="aside-centre-categorie">
//                         <div class="titre-cadeaux">
//                             <h2>A proximité</h2>
//                         </div>
//                         <div class="d-flex">
//                             <div class="registre-cadeaux">
//                                 <div class="destinataire">
//                                     <h3>Par destinataire</h3>
//                                     <h4>Pour Lui</h4>
//                                 </div>
//                                 <div class="interet">
//                                     <h3>Par intérêt</h3>
//                                     <h4>Pour les gourmands</h4>
//                                 </div>
//                             </div>
//                             <div class="aside-droite-categorie">
//                                 <div class="plus">
//                                     <h3>Plus</h3>
//                                     <h4>Carte cadeaux</h4>
//                                     <h4>Carte personnalisés</h4>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 </div>"