export class PersonajeSW {
  anio_nacimiento: string;
  color_ojos: string;
  peliculas: string[];
  genero: string;
  color_cabello: string;
  talla: string;
  mundo_hogar: string;
  peso: string;
  nombre: string;
  color_piel: string;
  creado: string;
  editado: string;
  especies: string[];
  naves: string[];
  url: string;
  vehiculos: string[];

  constructor({
    birth_year,
    eye_color,
    films,
    gender,
    hair_color,
    height,
    homeworld,
    mass,
    name,
    skin_color,
    created,
    edited,
    species,
    starships,
    url,
    vehicles,
  }: {
    birth_year: string;
    eye_color: string;
    films: string[];
    gender: string;
    hair_color: string;
    height: string;
    homeworld: string;
    mass: string;
    name: string;
    skin_color: string;
    created: string;
    edited: string;
    species: string[];
    starships: string[];
    url: string;
    vehicles: string[];
  }) {
    this.anio_nacimiento = birth_year;
    this.color_ojos = eye_color;
    this.peliculas = films;
    this.genero = gender;
    this.color_cabello = hair_color;
    this.talla = height;
    this.mundo_hogar = homeworld;
    this.peso = mass;
    this.nombre = name;
    this.color_piel = skin_color;
    this.creado = created;
    this.editado = edited;
    this.especies = species;
    this.naves = starships;
    this.url = url;
    this.vehiculos = vehicles;
  }
}