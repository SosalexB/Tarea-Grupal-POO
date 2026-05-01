class Estadisticas {
    fuerza: number = 10;
    agilidad: number = 10; 
}

class Arma {
    nombre: string;
    danio: number;

    constructor (nombre: string, danio: number){
        this.nombre = nombre;
        this.danio = danio;
    }
}
class Heroe{
    nombre: string;
    cuerpo: Estadisticas;
    equipo: Arma | null;
    constructor(nombre: string) {
        this.nombre = nombre;
        this.cuerpo = new Estadisticas();
        this.equipo = null;
    }
    equiparArma(armaRecogida: Arma):void{
        this.equipo = armaRecogida;
        console.log(`${this.nombre} ha equipado ${armaRecogida.nombre}`);
    }
}