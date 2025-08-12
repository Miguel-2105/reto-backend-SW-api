import PersonaController from '../../PEOPLENEW/src/controllers/PersonaController';

describe('Controlador PersonaController', () => {
  let controlador: PersonaController;

  beforeEach(() => {
    controlador = new PersonaController();
  });

  it('debe manejar la solicitud para guardar una persona correctamente', async () => {
    const datos = { nombre: 'Carlos', edad: 40, pais: 'Peru', email: '1234@gmail.com' };
    const resultado = await controlador.almacenar(datos);
    expect(resultado.statusCode).toBe(201);
    expect(resultado.personaNueva?.nombre).toMatch(/Carlos/);
  });

  it('debe retornar error si faltan datos requeridos', async () => {
    const datos = { nombre: 'Carlos' }; // Falta edad, país, email
    const resultado = await controlador.almacenar(datos);
    expect(resultado.statusCode).toBe(400);
    expect(resultado.body).toMatch(/Datos inválidos/);
  });
});