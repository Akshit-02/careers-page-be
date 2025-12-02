import { getCareerPageBySlugHandler } from "./resolvers/getCareerPageBySlug.js";

export const handler = async (event) => {
  const { fieldName } = event;

  try {
    switch (fieldName) {
      case "getCareerPageBySlug":
        return await getCareerPageBySlugHandler(event);
      default:
        throw new Error(`Unsupported operation: ${fieldName}`);
    }
  } catch (error) {
    console.error("Error in careersPage lambda:", error);
  }
};
