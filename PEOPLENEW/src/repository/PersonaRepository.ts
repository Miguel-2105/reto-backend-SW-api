import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { Persona } from '../models/Persona';
import { REGION } from '../../../utils/constants';

const dynamoClient = new DynamoDBClient({ region: REGION });

export class PersonaRepository {
  async guardar(persona: Persona): Promise<void> {
    const command = new PutCommand({
      TableName: 'PersonajesSW',
      Item: persona,
    });
    await dynamoClient.send(command);
  }
}