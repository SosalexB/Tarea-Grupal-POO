class HeroeDeAventura {
    nombre: string; 
    nivel: number;
    estaVivo: boolean;
    fechaCreacion: Date;
    habilidades: string [];
    cuerpo: Estadisticas; // Relación de COMPOSICIÓN
    equipo: Arma | null;

    constructor (nombre: string, habilidades: string[]) {
        this.nombre = nombre;
        this.nivel = 1;
        this.estaVivo = true;
        this.fechaCreacion = (new Date());
        this.habilidades = habilidades;
        this.cuerpo = new Estadisticas;
        this.equipo = null;
    }

    recibirDanio(puntos: number): void {
        puntos=100-1;
        if (puntos<=0) {
            this.estaVivo=false;
        }
    }
    subirNivel(): void {
        this.nivel = this.nivel + 1;
		console.log(this.nombre+"ha subido al nivel"+this.nivel);
    }
    generarFicha(): string {
        return "Heroe:"+this.nombre+"Nivel:"+this.nivel+"Estado:"+this.estaVivo;
    }

    equiparArma(armaRecogida: Arma): void {
        this.equipo = armaRecogida;
        console.log(`${this.nombre} ha equipado ${armaRecogida.nombre}`);
    }
}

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