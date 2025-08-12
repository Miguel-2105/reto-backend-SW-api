import { PersonajeSW } from "../models/PersonajeSW";
import { PersonajeSWFusionado } from "../models/PersonajeSWFusionado";

export default interface IPerssonajeRepository {
  ObtenerPersonajeSW(id: string): Promise<PersonajeSW | any>;
  ObtenerDatosMeteorologicos(place: string): Promise<any>;
  GuardarPersonajeFusionadoDyDB(personajeData: PersonajeSW, weatherData: any): Promise<PersonajeSWFusionado | any>;
  ObtenerListaPersonajesDyDB(): Promise<any>;
}