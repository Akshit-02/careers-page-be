import * as ddb from "@aws-appsync/utils/dynamodb";

export function request(ctx) {
  const { limit = 20, nextToken, sectionId } = ctx.arguments;
  return ddb.query({
    index: "careersPageSectionContentBySectionId",
    query: { sectionId: { eq: sectionId } },
    limit,
    nextToken,
  });
}

export function response(ctx) {
  const { items, nextToken } = ctx.result;
  return { items, nextToken };
}
