import { PersonajeSWFusionado } from '../models/PersonajeSWFusionado';

export default interface IPersonajeController {
  ObtenerPersonajeSWFusionado(event: any, context: any): Promise<PersonajeSWFusionado | any>;
  ObtenerPersonajesSWDyDB(event: any, context: any): Promise<any>;
}