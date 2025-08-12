import PersonajeController from '../../PEOPLESTARWARS/src/controllers/PersonajeController';
import PersonajeService from '../../PEOPLESTARWARS/src/services/PersonajeService';

jest.mock('../../PEOPLESTARWARS/src/services/PersonajeService');

describe('Controlador PersonajeController', () => {
  let controller: PersonajeController;
  let mockService: jest.Mocked<PersonajeService>;

  beforeEach(() => {
    mockService = new PersonajeService() as jest.Mocked<PersonajeService>;
    controller = new PersonajeController();
    // @ts-ignore
    controller.personajeService = mockService;
  });

  it('debe retornar datos fusionados correctamente', async () => {
    mockService.ObtenerPersonajeFusionado.mockResolvedValue({
      nombre: 'Luke Skywalker',
      clima_mundo_hogar: { temp: 289.76 }
    });

    const event = { pathParameters: { id: '1' } };
    const resultado = await controller.ObtenerPersonajeSWFusionado(event, {});
    expect(resultado.nombre).toBe('Luke Skywalker');
    expect(resultado.clima_mundo_hogar.temp).toBe(289.76);
  });

  it('debe lanzar error si no se encuentra el personaje', async () => {
    mockService.ObtenerPersonajeFusionado.mockRejectedValue(new Error('Personaje con ID 999 no encontrado'));

    const event = { pathParameters: { id: '999' } };
    await expect(controller.ObtenerPersonajeSWFusionado(event, {})).rejects.toThrow('Personaje con ID 999 no encontrado');
  });
});