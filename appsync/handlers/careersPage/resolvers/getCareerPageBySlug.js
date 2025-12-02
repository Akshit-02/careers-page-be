import { getCareerPageSectionsByCompanyId } from "../lib/careerPageSection.js";
import { getCareerPageSectionContentBySectionId } from "../lib/careerPageSectionContent.js";
import { getCompanyBySlug } from "../lib/company.js";
import { getJobsByCompanyId } from "../lib/job.js";
import { getThemeSettingsByCompanyId } from "../lib/themeSettings.js";

export const getCareerPageBySlugHandler = async (event) => {
  try {
    const { slug } = event.arguments;

    const company = await getCompanyBySlug(slug);

    const [theme, jobs, sections] = await Promise.all([
      getThemeSettingsByCompanyId(company.id),
      getJobsByCompanyId(company.id),
      getCareerPageSectionsByCompanyId(company.id),
    ]);

    const sectionsWithContent = [];
    for (const section of sections) {
      const content = await getCareerPageSectionContentBySectionId(section.id);
      sectionsWithContent.push({ ...section, content });
    }

    console.log("jobs", jobs);

    return {
      company,
      theme,
      jobs,
      sections: sectionsWithContent,
    };
  } catch (error) {
    console.error("Error in getCareerPageBySlugHandler:", error);
    throw error;
  }
};
