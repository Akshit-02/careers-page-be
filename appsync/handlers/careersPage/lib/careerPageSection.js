import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient();
const db = DynamoDBDocumentClient.from(client);

const { CAREERS_PAGE_SECTIONS_TABLE_NAME } = process.env;

export const getCareerPageSectionsByCompanyId = async (companyId) => {
  const params = {
    TableName: CAREERS_PAGE_SECTIONS_TABLE_NAME,
    IndexName: "careersPageSectionsByCompanyId",
    KeyConditionExpression: "companyId = :companyId",
    FilterExpression: "isArchived = :isArchived",
    ExpressionAttributeValues: {
      ":companyId": companyId,
      ":isArchived": false,
    },
    ScanIndexForward: true,
  };

  const result = await db.send(new QueryCommand(params));

  return result.Items || [];
};
