const CARTAS_POR_PAGINA = 6;
let deckId = "new";   // la primera vez uso "new" y la api me crea un mazo
let paginas = [];     // aca guardo las cartas de cada pagina que ya traje
let paginaActual = -1;

// 4 abc
function cargarCartas(){
    fetch(`https://deckofcardsapi.com/api/deck/${deckId}/draw/?count=${CARTAS_POR_PAGINA}`)
        .then(function(respuesta){
            return respuesta.json();
        })
        .then(function(datos){
            if(datos.cards.length === 0){
                alert("No quedan mas cartas en el mazo");
                return;
            }
            deckId = datos.deck_id; // asi las siguientes salen del mismo mazo

            const cartas = [];
            for(let i=0;i<datos.cards.length;i++){
                const c = datos.cards[i];
                cartas.push(new Carta(c.code, c.value, c.suit, c.image));
            }
            paginas.push(cartas);
            paginaActual = paginas.length - 1;
            mostrarCartas();
        })
        .catch(function(error){
            console.error(error);
            alert("Error de conexión con la API.");
        });

        
}

function mostrarCartas(){
    const contenedor = document.getElementById("cartas");
    contenedor.innerHTML = "";
    const cartas = paginas[paginaActual];
    for(let i=0;i<cartas.length;i++){
        contenedor.appendChild(cartas[i].createHtmlElement());
    }
}

// 5 a y c 
function paginaSiguiente(){
    if(paginaActual < paginas.length - 1){
        // esta pagina ya la habia traido antes
        paginaActual = paginaActual + 1;
        mostrarCartas();
    }else{
        cargarCartas();
    }
}
document.getElementById("siguiente").addEventListener("click", paginaSiguiente);

// 5 b y c

function paginaAnterior(){
    if(paginaActual > 0){
        paginaActual = paginaActual - 1;
        mostrarCartas();
    }else{
        alert("No hay cartas anteriores");
    }
}
document.getElementById("anterior").addEventListener("click", paginaAnterior);


cargarCartas();