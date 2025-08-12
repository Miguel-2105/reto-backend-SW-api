import PersonajeRepository from '../../PEOPLESTARWARS/src/repository/PersonajeRepository';
import { PersonajeSW } from '../../PEOPLESTARWARS/src/models/PersonajeSW';

jest.mock('../../utils/dFetch', () => ({
  DFetcher: jest.fn().mockImplementation(() => ({
    dFetch: jest.fn().mockResolvedValue({ data: { name: 'Luke Skywalker', birth_year: '19BBY', eye_color: 'blue', films: [], gender: 'male', hair_color: 'blond', height: '172', homeworld: 'https://swapi.py4e.com/api/planets/1/', mass: '77', skin_color: 'fair', created: '2014-12-09T13:50:51.644000Z', edited: '2014-12-20T21:17:56.891000Z', species: [], starships: [], url: '', vehicles: [] } })
  }))
}));

describe('PersonajeRepository - ObtenerPersonajeSW', () => {
  it('debe retornar una instancia de PersonajeSW', async () => {
    const repo = new PersonajeRepository();
    const personaje = await repo.ObtenerPersonajeSW('1');
    expect(personaje).toBeInstanceOf(PersonajeSW);
    expect(personaje.nombre).toBe('Luke Skywalker');
  });
});


jest.mock('aws-sdk', () => {
  const putMock = jest.fn().mockReturnValue({ promise: jest.fn().mockResolvedValue(undefined) });
  return {
    DynamoDB: {
      DocumentClient: jest.fn(() => ({
        put: putMock,
      })),
    },
  };
});

describe('PersonajeRepository - GuardarPersonajeFusionadoDyDB', () => {
  it('debe guardar un personaje fusionado sin errores', async () => {
    const repo = new PersonajeRepository();
    const personajeData = new PersonajeSW({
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
    });
    const weatherData = { main: { temp: 289.76, humidity: 82 } };
    const resultado = await repo.GuardarPersonajeFusionadoDyDB(personajeData, weatherData);
    expect(resultado).toHaveProperty('clima_mundo_hogar');
    expect(resultado).toHaveProperty('id');
  });
});