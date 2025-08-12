import { ORIGEN_PERSONALIZADO } from "../../../utils/constants";

export class Persona {
  id: string;
  nombre: string;
  edad: number;
  pais: string;
  email: string;
  creadoEn: string;
  origen: string

  constructor(data: Partial<Persona>) {
    this.id = data.id ?? '';
    this.nombre = data.nombre ?? '';
    this.edad = data.edad ?? 0;
    this.pais = data.pais ?? '';
    this.email = data.email ?? '';
    this.creadoEn = data.creadoEn ?? new Date().toISOString();
    this.origen = data.origen ?? ORIGEN_PERSONALIZADO;
  }
}