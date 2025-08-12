import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { OPEN_WHEATHER_BASE_URL, SWAPI_BASE_URL, APPID, ORIGEN_FUSION, REGION } from "../../../utils/constants";
import { DFetcher } from "../../../utils/dFetch";
import { PersonajeSW } from "../models/PersonajeSW";
import { PersonajeSWFusionado } from "../models/PersonajeSWFusionado";
import { v4 as uuidv4 } from 'uuid';

const dynamoClient = new DynamoDBClient({ region: REGION });

export default class PersonajeRepository {

  constructor() {}

  async ObtenerPersonajeSW(id: string): Promise<PersonajeSW | any> {
    try {
      const dFetch = new DFetcher(SWAPI_BASE_URL);
      const res = await dFetch.dFetch({ verb: 'get', path: `/people/${id}`, headers: {'Content-Type': 'application/json' }});
      console.log('Respuesta de SWAPI:');
      console.log(res?.data);
      const personaje = res?.data;
      return new PersonajeSW(personaje);
    } catch(error) {
      console.error('Error al obtener datos de SWAPI:', error);
    }
    return null;
  }

  async ObtenerDatosMeteorologicos(place: string): Promise<any> {
    try {
      const dFetch = new DFetcher(OPEN_WHEATHER_BASE_URL);
      const res = await dFetch.dFetch({ 
        verb: 'get', 
        path: 'weather', 
        params: {
          q: place,
          appid: APPID
        },
        headers: {'Content-Type': 'application/json' }});
      console.log('Respuesta de OpenWeather:');
      console.log(res?.data);
      return res?.data;
    } catch(error) {
      console.error('Error al obtener datos de SWAPI:', error);
    }
    return null;
  }

  async GuardarPersonajeFusionadoDyDB(personajeData: PersonajeSW, weatherData: any): Promise<PersonajeSWFusionado | any> {
    try {
      const id = uuidv4();
      const newPersonaje = new PersonajeSWFusionado(personajeData, weatherData.main, id, ORIGEN_FUSION);
      console.log('newPersonaje');
      console.log(newPersonaje);

      const command = new PutCommand({
        TableName: 'PersonajesSW',
        Item: newPersonaje,
      });
      await dynamoClient.send(command);
      return newPersonaje;
    } catch (error) {
      console.error('Error al guardar personaje en DynamoDB:', error);
      return { success: false, message: 'Error al guardar personaje' };
    }
  }

  async ObtenerListaPersonajesDyDB(): Promise<any> {
    const params = {
      TableName: 'PersonajesSW',
      IndexName: 'origen-index',
      KeyConditionExpression: "#origen = :valor",
      ExpressionAttributeNames: {
        "#origen": "origen"
      },
      ExpressionAttributeValues: {
        ":valor": "FUSION"
      }
    };

    try {
      const command = new QueryCommand(params);
      const data = await dynamoClient.send(command);
      console.log(data.Items);
      return data.Items;
    } catch (error) {
      console.error('Error al obtener personajes de DynamoDB:', error);
      throw new Error('Error al obtener personajes de la base de datos');
    }
  }
}