import * as ddb from "@aws-appsync/utils/dynamodb";

export function request(ctx) {
  const { limit = 20, nextToken, slug } = ctx.arguments;
  return ddb.query({
    index: "companyBySlug",
    query: { slug: { eq: slug } },
    limit,
    nextToken,
  });
}

export function response(ctx) {
  const { items, nextToken } = ctx.result;
  return { items, nextToken };
}
