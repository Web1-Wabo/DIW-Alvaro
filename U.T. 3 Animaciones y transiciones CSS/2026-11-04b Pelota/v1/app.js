const boton = document.querySelector(".boton")
boton.addEventListener("click", moverPelota);

function moverPelota(e){
    const pelota = document.querySelector(".pelota");
    pelota.classList.toggle("parada")
}