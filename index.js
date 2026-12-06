/*const entretien =document.querySelector("#entretien");
const menu = document.querySelector("#menu");
entretien.addEventListener("click", () => {
    menu.classList.toggle("ouvert");
});
*/
const principale =document.querySelector("#principale");
const minis =document.querySelectorAll(".mini");
minis.forEach(mini => {
    mini.addEventListener("click", ()=>{
        principale.src= mini.src;
        principale.alt= mini.alt;
    });
});

let niveauTaille = 0;
function appliquerTaille () {
document.body.dataset.taille = niveauTaille;
}
boutonDiminuer.addEventListener("click", function (evenement){
niveauTaille = Math.max(-1, niveauTaille - 1);
appliquerTaille();
})
boutonAgrandir.addEventListener("click", function (evenement){
niveauTaille = Math.min(2, niveauTaille + 1);
appliquerTaille();
})