import IPersonajeController from '../interfaces/IPersonajeController';
//import { PersonajeResponse } from '../models/PersonajeSW';
import PersonajeService from '../services/PersonajeService';

export default class PersonajeController implements IPersonajeController {

  private personajeService: PersonajeService;

  constructor() {
    this.personajeService = new PersonajeService();
  }

  async ObtenerPersonajeSWFusionado(event: any, context: any): Promise<any> {
    const id = event.pathParameters?.id;
    console.log(`Obteniendo personaje fusionado con ID: ${id}`)
    const personajeData = await this.personajeService.ObtenerPersonajeFusionado(id);
    return personajeData;
  }

  async ObtenerPersonajesSWDyDB(event: any, context: any): Promise<any> {
    const personajesData = await this.personajeService.ObtenerPersonajesDyDB();
    return personajesData;
  }
};