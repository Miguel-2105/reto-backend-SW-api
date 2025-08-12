import { PersonajeSW } from "./PersonajeSW";

export class PersonajeSWFusionado {
  id: string;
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
  clima_mundo_hogar: string;
  origen: string;

  constructor(data: PersonajeSW, clima: any, id: string, origen: string) {
    this.id = id;
    this.anio_nacimiento = data.anio_nacimiento;
    this.color_ojos = data.color_ojos;
    this.peliculas = data.peliculas;
    this.genero = data.genero;
    this.color_cabello = data.color_cabello;
    this.talla = data.talla;
    this.mundo_hogar = data.mundo_hogar;
    this.peso = data.peso;
    this.nombre = data.nombre;
    this.color_piel = data.color_piel;
    this.creado = data.creado;
    this.editado = data.editado;
    this.especies = data.especies;
    this.naves = data.naves;
    this.url = data.url;
    this.vehiculos = data.vehiculos;
    this.clima_mundo_hogar = clima;
    this.origen = origen;
  }

}