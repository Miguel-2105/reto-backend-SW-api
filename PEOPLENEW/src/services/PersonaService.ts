import { ORIGEN_PERSONALIZADO } from '../../../utils/constants';
import { Persona } from '../models/Persona';
import { PersonaRepository } from '../repository/PersonaRepository';
import { v4 as uuidv4 } from 'uuid';

export class PersonaService {
  private repository: PersonaRepository;

  constructor() {
    this.repository = new PersonaRepository();
  }

  async crearPersona(data: Persona): Promise<Persona> {


    const persona: Persona = {
      ...data,
      id: uuidv4(),
      creadoEn: new Date().toISOString(),
      origen: ORIGEN_PERSONALIZADO,
    };
    await this.repository.guardar(persona);

    return persona;
  }
}