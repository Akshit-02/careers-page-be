import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient();
const db = DynamoDBDocumentClient.from(client);

const { THEME_SETTINGS_TABLE_NAME } = process.env;

export const getThemeSettingsByCompanyId = async (companyId) => {
  const params = {
    TableName: THEME_SETTINGS_TABLE_NAME,
    IndexName: "themeSettingsByCompanyId",
    KeyConditionExpression: "companyId = :companyId",
    ExpressionAttributeValues: {
      ":companyId": companyId,
    },
  };

  const result = await db.send(new QueryCommand(params));

  return result.Items?.[0] ?? null;
};
