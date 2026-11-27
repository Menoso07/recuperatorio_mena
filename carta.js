// 3 a y b
class Carta{
    constructor(code,value,suit,imagen){
        this.code = code;
        this.value = value;
        this.suit = suit;
        this.imagen = imagen;
    }

    // 3 c 
    toJsonString(){
        return JSON.stringify(this);
    }
