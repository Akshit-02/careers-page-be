import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient();
const db = DynamoDBDocumentClient.from(client);

const { CAREERS_PAGE_SECTION_CONTENT_TABLE_NAME } = process.env;

export const getCareerPageSectionContentBySectionId = async (sectionId) => {
  const params = {
    TableName: CAREERS_PAGE_SECTION_CONTENT_TABLE_NAME,
    IndexName: "careersPageSectionContentBySectionId",
    KeyConditionExpression: "sectionId = :sectionId",
    ExpressionAttributeValues: {
      ":sectionId": sectionId,
    },
  };

  const result = await db.send(new QueryCommand(params));

  return result.Items?.[0] ?? null;
};
