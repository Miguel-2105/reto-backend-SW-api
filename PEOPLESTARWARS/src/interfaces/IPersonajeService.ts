import { PersonajeSWFusionado } from "../models/PersonajeSWFusionado";

export default interface IPersonajeService {
  ObtenerPersonajeFusionado(id: string): Promise<PersonajeSWFusionado | any>;
  ObtenerPersonajesDyDB(): Promise<any>;
}