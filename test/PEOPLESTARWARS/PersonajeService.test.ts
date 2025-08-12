import PersonajeService from '../../PEOPLESTARWARS/src/services/PersonajeService';
import PersonajeRepository from '../../PEOPLESTARWARS/src/repository/PersonajeRepository';
import { PersonajeSW } from '../../PEOPLESTARWARS/src/models/PersonajeSW';

jest.mock('../../PEOPLESTARWARS/src/repository/PersonajeRepository');

describe('Servicio PersonajeService', () => {
  let service: PersonajeService;
  let mockRepo: jest.Mocked<PersonajeRepository>;

  beforeEach(() => {
    mockRepo = new PersonajeRepository() as jest.Mocked<PersonajeRepository>;
    service = new PersonajeService();
    // @ts-ignore
    service.personajeRepository = mockRepo;
  });

  it('debe fusionar datos de personaje y clima correctamente', async () => {
    mockRepo.ObtenerPersonajeSW.mockResolvedValue(new PersonajeSW({
      birth_year: '19BBY',
      eye_color: 'blue',
      films: [],
      gender: 'male',
      hair_color: 'blond',
      height: '172',
      homeworld: 'https://swapi.py4e.com/api/planets/1/',
      mass: '77',
      name: 'Luke Skywalker',
      skin_color: 'fair',
      created: '2014-12-09T13:50:51.644000Z',
      edited: '2014-12-20T21:17:56.891000Z',
      species: [],
      starships: [],
      url: '',
      vehicles: []
    }));
    mockRepo.ObtenerDatosMeteorologicos.mockResolvedValue({
      main: { temp: 289.76, humidity: 82 }
    });

    mockRepo.GuardarPersonajeFusionadoDyDB.mockResolvedValue({
      nombre: 'Luke Skywalker',
      clima_mundo_hogar: { temp: 289.76 },
    });

    const resultado = await service.ObtenerPersonajeFusionado('1');
    expect(resultado).toHaveProperty('clima_mundo_hogar');
    expect(resultado).toHaveProperty('nombre', 'Luke Skywalker');
  });

  it('debe lanzar error si no encuentra el personaje', async () => {
    mockRepo.ObtenerPersonajeSW.mockResolvedValue(null);

    await expect(service.ObtenerPersonajeFusionado('999')).rejects.toThrow('Personaje con ID 999 no encontrado');
  });
});