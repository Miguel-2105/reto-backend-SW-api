import { APIGatewayProxyHandler } from 'aws-lambda';
import PersonaController from './controllers/PersonaController';

const controller = new PersonaController();

export const almacenarNuevaPersona: APIGatewayProxyHandler = async (event) => {
  try {
    if (!event.body) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Body requerido' }),
      };
    }

    const body = JSON.parse(event.body);
    const resultado = await controller.almacenar(body);

    return {
      statusCode: 201,
      body: JSON.stringify(resultado),
    };
  } catch (error) {
    console.error('Error en almacenar persona:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: (error as Error).message }),
    };
  }
};