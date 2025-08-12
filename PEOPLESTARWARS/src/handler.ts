import { APIGatewayProxyHandler } from 'aws-lambda';
import PersonajeController from './controllers/PersonajeController';

const controller = new PersonajeController();

export const ObtenerPersonajeSWFusionado = async (event: APIGatewayProxyHandler, context: any) => {
  return await controller.ObtenerPersonajeSWFusionado(event, context);
};

export const ObtenerPersonajesSWDyDB = async (event: APIGatewayProxyHandler, context: any) => {
  return await controller.ObtenerPersonajesSWDyDB(event, context);
};