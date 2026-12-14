let posicionActual = -810;

const nDivNumero = document.getElementById("eDivNumero");

//puedo acceder al css desde JavaScript usando la propiedad style de la 
//etiqueta


//ejecuta la funcion indicada de forma indefinida
// segun los milisegundos
setInterval(
    function(){
        nDivNumero.style.backgroundPositionX = `${posicionActual}px`;

        if(posicionActual !== 0){
            posicionActual = posicionActual+90;
        }
    },
    1000
)
