import { Persona } from '../models/Persona';
import { PersonaService } from '../services/PersonaService';
import { personaSchema } from '../validations/PersonaValidator';

export default class PersonaController {
  private service: PersonaService;

  constructor() {
    this.service = new PersonaService();
  }

  async almacenar(body: any) {
    const { error, value } = personaSchema.validate(body, { abortEarly: false });

    if (error) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          mensaje: 'Datos inválidos',
          detalles: error.details.map((d) => d.message)
        })
      };
    }

    const personaNueva = await this.service.crearPersona(value);
    return {
      statusCode: 201,
      mensaje: 'Persona almacenada con éxito',
      personaNueva,
    };
  }
}