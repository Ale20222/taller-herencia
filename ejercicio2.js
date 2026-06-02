class Contenido {
  constructor(titulo, genero, anio) {
    this.titulo = titulo;
    this.genero = genero;
    this.anio = anio;
    this.disponible = true;
  }

  ficha() {
    return `${this.titulo} | ${this.genero} | ${this.anio}`;
  }

  retirar() {
    this.disponible = false;

    return `${this.titulo} fue retirado del catálogo.`;
  }

  estado() {
    if (this.disponible) {
      return `${this.titulo} está disponible.`;
    } else {
      return `${this.titulo} está retirado.`;
    }
  }
}

class Pelicula extends Contenido {
  constructor(titulo, genero, anio, duracion) {
    super(titulo, genero, anio);

    this.duracion = duracion;
  }

  duracionFormateada() {
    let horas = Math.floor(this.duracion / 60);
    let minutos = this.duracion % 60;

    return `${horas}h ${minutos}min`;
  }

  ficha() {
    return `${this.titulo} | ${this.genero} | ${this.anio} | Duración: ${this.duracionFormateada()}`;
  }
}

class Serie extends Contenido {
  constructor(titulo, genero, anio, temporadas) {
    super(titulo, genero, anio);

    this.temporadas = temporadas;
    this.episodiosPorTemporada = 0;
  }

  registrarEpisodios(cantidad) {
    this.episodiosPorTemporada = cantidad;
  }

  totalEpisodios() {
    return this.temporadas * this.episodiosPorTemporada;
  }

  ficha() {
    return `${this.titulo} | ${this.genero} | ${this.anio} | Temporadas: ${this.temporadas} | Episodios totales: ${this.totalEpisodios()}`;
  }
}

const pelicula1 = new Pelicula("Interstellar", "Ciencia ficción", 2014, 169);
const pelicula2 = new Pelicula("Lorax","Animada", 2012, 86);

const serie1 = new Serie("Dark", "Suspenso", 2017, 3);
const serie2 = new Serie("Friends", "Comedia", 1994, 10);

serie1.registrarEpisodios(10);
serie2.registrarEpisodios(24);

//console.log(pelicula1.ficha());
//console.log(pelicula2.ficha());

//console.log(serie1.ficha());
//console.log(serie2.ficha());

//console.log(pelicula2.retirar());
//console.log(pelicula2.estado());

const pelicula3 = new Pelicula("Titanic", "Drama", 1997, 195);
const serie3 = new Serie("Breaking Bad", "Drama", 2008, 5);

serie3.registrarEpisodios(13);

const catalogo = [pelicula1, pelicula2, pelicula3, serie1, serie2, serie3];

//console.log("===== CATÁLOGO =====");
for (let i = 0; i < catalogo.length; i++) {
  //console.log(catalogo[i].ficha());
}

//console.log(pelicula1.retirar());
//console.log(serie2.retirar());

//console.log(pelicula1.estado());
//console.log(serie2.estado());

let disponibles = 0;

for (let i = 0; i < catalogo.length; i++) {
  if (catalogo[i].disponible === true) {
    disponibles++;
  }
}

console.log("Cantidad de contenidos disponibles:", disponibles);