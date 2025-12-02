import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient();
const db = DynamoDBDocumentClient.from(client);

const { COMPANY_TABLE_NAME } = process.env;

export const getCompanyBySlug = async (slug) => {
  const params = {
    TableName: COMPANY_TABLE_NAME,
    IndexName: "companyBySlug",
    KeyConditionExpression: "slug = :slug",
    ExpressionAttributeValues: {
      ":slug": slug,
    },
  };

  const result = await db.send(new QueryCommand(params));

  return result.Items?.[0] ?? null;
};
