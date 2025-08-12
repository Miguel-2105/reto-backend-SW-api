import { PersonaService } from '../../PEOPLENEW/src/services/PersonaService';

describe('Servicio PersonaService', () => {
  let servicio: PersonaService;

  beforeEach(() => {
    servicio = new PersonaService();
  });

  it('debe llamar al repositorio para guardar una persona', async () => {
    const persona = {
      nombre: 'Luis',
      edad: 32,
      pais: 'peru',
      email: 'luchito@email.com',
      id: '123',
      creadoEn: new Date().toISOString(),
      origen: 'PERSONALIZADO',
    };
    const resultado = await servicio.crearPersona(persona);
    expect(resultado.nombre).toMatch(/Luis/);
  });
});