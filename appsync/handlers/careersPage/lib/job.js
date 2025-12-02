import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, QueryCommand } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient();
const db = DynamoDBDocumentClient.from(client);

const { JOBS_TABLE_NAME } = process.env;

export const getJobsByCompanyId = async (companyId) => {
  const params = {
    TableName: JOBS_TABLE_NAME,
    IndexName: "jobsByCompanyId",
    KeyConditionExpression: "companyId = :companyId",
    ExpressionAttributeValues: {
      ":companyId": companyId,
      ":isActive": true,
    },
    FilterExpression: "isActive = :isActive",
  };

  console.log("Query params for jobs:", params);

  const result = await db.send(new QueryCommand(params));

  console.log("Jobs result:", result.Items);

  return result.Items || [];
};
