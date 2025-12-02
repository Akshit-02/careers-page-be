import * as ddb from "@aws-appsync/utils/dynamodb";

export function request(ctx) {
  const { limit = 20, nextToken, companyId } = ctx.arguments;
  return ddb.query({
    index: "careersPageSectionsByCompanyId",
    query: { companyId: { eq: companyId } },
    limit,
    nextToken,
  });
}

export function response(ctx) {
  const { items, nextToken } = ctx.result;
  return { items, nextToken };
}
