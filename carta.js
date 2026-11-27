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

}