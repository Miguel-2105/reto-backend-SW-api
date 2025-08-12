import { PersonaRepository } from '../../PEOPLENEW/src/repository/PersonaRepository';
import { Persona } from '../../PEOPLENEW/src/models/Persona';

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

describe('Repositorio PersonaRepository', () => {
  it('debe guardar una persona sin lanzar errores', async () => {
    const repo = new PersonaRepository();
    const persona = new Persona({ nombre: 'Luis',
      edad: 32,
      pais: 'peru',
      email: 'luchito@email.com',
      id: '123',
      creadoEn: new Date().toISOString(),
      origen: 'PERSONALIZADO',
    });
    await expect(repo.guardar(persona)).resolves.toBeUndefined();
  });
});