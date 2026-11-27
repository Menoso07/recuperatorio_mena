// 3 a y b
class Carta{
    constructor(code,value,suit,imagen){
        this.code = code;
        this.value = value;
        this.suit = suit;
        this.imagen = imagen;
    }

    // 3 c1
    toJsonString(){
        return JSON.stringify(this);
    }
    // 3 c2
    static createFromJsonString(json){
        const datos = JSON.parse(json);
        return new Carta(datos.code, datos.value, datos.suit, datos.imagen);
    }
    // 3 c3
    createHtmlElement(){
        const div = document.createElement("div");
        div.classList.add("Carta");

        const codigo = document.createElement("h3");
        codigo.textContent = this.code;

        const valor = document.createElement("p");
        valor.textContent = "Valor: " + this.value;

        const palo = document.createElement("p");
        palo.textContent = "Palo: " + this.suit;

        // 6 a
        const a = document.createElement("a");
        a.href = this.imagen;
        a.target = "_blank";
        const img = document.createElement("img");
        img.src = this.imagen;
        img.alt = this.code;
        a.appendChild(img);

        // 6 b
        const btnGuardar = document.createElement("button");
        btnGuardar.textContent = "guardar";
        btnGuardar.addEventListener("click", ()=>{
            Carta.guardarCarta(this);
        });

        div.append(a);
        div.append(codigo);
        div.append(valor);
        div.append(palo);
        div.append(btnGuardar);

        return div;
    }

    // 7
    static guardarCarta(carta){
        const guardadasJson = localStorage.getItem("cartasGuardadas");
        let guardadas = guardadasJson ? JSON.parse(guardadasJson) : [];
        let existe = false;
        for(let i=0;i<guardadas.length;i++){
            if(guardadas[i].code === carta.code){
                existe = true;
                break;
            }
        }
        if(!existe){
            guardadas.push(JSON.parse(carta.toJsonString()));
            localStorage.setItem("cartasGuardadas", JSON.stringify(guardadas));
            alert("Carta guardada");
        }else{ 
            alert("Esa carta ya esta guardada");
        }
    }
}