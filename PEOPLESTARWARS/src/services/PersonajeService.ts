import { SIMILAR_PLACE } from "../../../utils/constants";
import { PersonajeSWFusionado } from "../models/PersonajeSWFusionado";
import PersonajeRepository from "../repository/PersonajeRepository";

export default class PersonajeService {
  private personajeRepository;

  constructor() {
    this.personajeRepository = new PersonajeRepository();
  }

  async ObtenerPersonajeFusionado(id: string): Promise<PersonajeSWFusionado | any> {
    const personajeData = await this.personajeRepository.ObtenerPersonajeSW(id);
    if (!personajeData) {
      throw new Error(`Personaje con ID ${id} no encontrado`);
    }

    const match = personajeData.mundo_hogar.match(/\/planets\/(\d+)\//);
    const planetId = match ? match[1] : '1';

    let placeId = SIMILAR_PLACE.find(place => place.key === planetId);
    if (!placeId) {
      placeId = SIMILAR_PLACE[0];
    }
    console.log('ID del planeta:');
    console.log(placeId);

    const weatherData = await this.personajeRepository.ObtenerDatosMeteorologicos(placeId.value);

    const res = await this.personajeRepository.GuardarPersonajeFusionadoDyDB(personajeData, weatherData);
    return res;
  }

  async ObtenerPersonajesDyDB(): Promise<any> {
    return this.personajeRepository.ObtenerListaPersonajesDyDB();
  }
}