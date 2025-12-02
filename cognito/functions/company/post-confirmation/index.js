import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuid } from "uuid";

const client = new DynamoDBClient();
const db = DynamoDBDocumentClient.from(client);

const put = (tableName, item) =>
  db.send(new PutCommand({ TableName: tableName, Item: item }));

const {
  COMPANY_TABLE,
  THEME_SETTINGS_TABLE,
  CAREERS_PAGE_SECTIONS_TABLE,
  CAREERS_PAGE_SECTION_CONTENT_TABLE,
} = process.env;

export const handler = async (event) => {
  try {
    const { userName, request, triggerSource } = event;
    const { email } = request.userAttributes;

    if (triggerSource === "PostConfirmation_ConfirmSignUp") {
      const now = new Date().toISOString();

      // --- 1. Company ---
      const companyPayload = {
        id: userName,
        email,
        onBoardingStepCompleted: "SIGNUP_COMPLETED",
        createdAt: now,
        updatedAt: now,
      };

      // --- 2. Theme Settings ---
      const themePayload = {
        id: uuid(),
        companyId: userName,
        primaryColor: "#5138ee",
        secondaryColor: "#3521B5",
        textColor: "#000000",
        backgroundColor: "#ffffff",
        createdAt: now,
        updatedAt: now,
      };

      // --- 3. Hero Section ---
      const heroSectionId = uuid();
      const heroSection = {
        id: heroSectionId,
        companyId: userName,
        type: "IMAGE_BANNER",
        order: 0,
        isArchived: false,
        createdAt: now,
        updatedAt: now,
      };

      const heroContent = {
        id: uuid(),
        sectionId: heroSectionId,
        title: "Join Our Amazing Team",
        description: "Build the future with us",
        buttonText: "View Open Roles",
        imageUrl: "public/common/photo-1522071820081-009f0129c71c.jpeg",
        createdAt: now,
        updatedAt: now,
      };

      // --- 4. About Section ---
      const aboutSectionId = uuid();
      const aboutSection = {
        id: aboutSectionId,
        companyId: userName,
        type: "IMAGE_TEXT",
        order: 1,
        isArchived: false,
        createdAt: now,
        updatedAt: now,
      };

      const aboutContent = {
        id: uuid(),
        sectionId: aboutSectionId,
        title: "About Our Company",
        description:
          "We are a fast-growing tech company focused on innovation and creating exceptional products that make a difference.",
        text: "We believe in working smart over working excessively, focusing on efficiency and discipline without compromising balance. When you join our team, you’ll experience the energy and intellectual stimulation of a startup—without the hype or pretension.",
        imageUrl: "public/common/1732618899716-dcc5ec5.png",
        createdAt: now,
        updatedAt: now,
      };

      // --- 5. Job List Section ---
      const jobListSectionId = uuid();
      const jobListSection = {
        id: jobListSectionId,
        companyId: userName,
        type: "JOB_LIST",
        order: 2,
        isArchived: false,
        createdAt: now,
        updatedAt: now,
      };

      const jobListContent = {
        id: uuid(),
        sectionId: jobListSectionId,
        title: "Open Positions",
        createdAt: now,
        updatedAt: now,
      };

      await Promise.all([
        put(COMPANY_TABLE, companyPayload),
        put(THEME_SETTINGS_TABLE, themePayload),
        put(CAREERS_PAGE_SECTIONS_TABLE, heroSection),
        put(CAREERS_PAGE_SECTIONS_TABLE, aboutSection),
        put(CAREERS_PAGE_SECTIONS_TABLE, jobListSection),
        put(CAREERS_PAGE_SECTION_CONTENT_TABLE, heroContent),
        put(CAREERS_PAGE_SECTION_CONTENT_TABLE, aboutContent),
        put(CAREERS_PAGE_SECTION_CONTENT_TABLE, jobListContent),
      ]);
    }

    return event;
  } catch (error) {
    console.error("Error in post-confirmation:", error);
    return event;
  }
};
