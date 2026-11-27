// punto 8 y 9
const divCartas = document.getElementById("cartas");
let cartasGuardadas = [];

function cargarCartasGuardadas(){
    const json = localStorage.getItem("cartasGuardadas");
    const datos = json ? JSON.parse(json) : [];

    cartasGuardadas = [];

    for(let i=0;i<datos.length;i++){
        const d = datos[i];
        cartasGuardadas.push(new Carta(d.code, d.value, d.suit, d.imagen));
    }
}

function mostrarCartasDOM(){
    divCartas.innerHTML = "";
    if(cartasGuardadas.length === 0){
        divCartas.textContent = "Todavía no guardaste ninguna carta.";
        return;
    }

    for(let i=0;i<cartasGuardadas.length;i++){
        const elemento = cartasGuardadas[i].createHtmlElement();
        divCartas.appendChild(elemento);
    }

    cargarCartasGuardadas();
    mostrarCartasDOM();
}


