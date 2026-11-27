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
    }
}