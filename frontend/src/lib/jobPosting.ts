export interface JobPostingAssessmentInput {
  title?: string;
  companyName?: string;
  description?: string;
  datePosted?: string;
  countryName?: string;
  countryIsoCode?: string;
  city?: string;
  jobType?: string;
  applicationDeadline?: string;
  salaryMin?: number | string;
  salaryMax?: number | string;
  jobRoles?: string[];
  status?: string;
}

export interface JobPostingAssessment {
  isEligible: boolean;
  isMultiRole: boolean;
  isAmbiguousSingleVacancy: boolean;
  missingRequired: string[];
  missingRecommended: string[];
  factualDescription: string;
  countryCodeOrName: string;
}

const MIN_DESCRIPTION_LENGTH = 50;
const MIN_DESCRIPTION_WORDS = 8;

const MULTI_VACANCY_TITLE_PATTERN =
  /\b(multiple|various|vacancies|openings|requirements?|hiring|recruitment|walk-in|categories|positions)\b/i;

const GENERIC_DESCRIPTION_PATTERN =
  /^(apply now|send (your )?cv|overseas job vacancy|urgent requirement|contact (us|whatsapp)|for more details)/i;

function normalizeText(val: string): string {
  return val.trim().toLowerCase().replace(/\s+/g, ' ');
}

/**
 * Evaluates whether a job record qualifies for Google JobPosting structured data
 * using only genuine, visibly rendered fields and strict single-vacancy checks.
 */
export function assessJobPostingEligibility(
  input: JobPostingAssessmentInput
): JobPostingAssessment {
  const cleanTitle = input.title?.trim() || '';
  const cleanCompany = input.companyName?.trim() || '';
  const cleanDescription = input.description?.trim() || '';
  const cleanRoles = (input.jobRoles || []).map((r) => r.trim()).filter(Boolean);

  const isMultiRole =
    cleanRoles.length > 1 || MULTI_VACANCY_TITLE_PATTERN.test(cleanTitle);
  const isAmbiguousSingleVacancy = !isMultiRole && cleanRoles.length === 0;

  const countryCodeOrName =
    input.countryIsoCode?.trim().toUpperCase() || input.countryName?.trim() || '';

  const missingRequired: string[] = [];

  if (cleanTitle.length < 3) {
    missingRequired.push('Specific Job Title');
  } else if (
    cleanCompany &&
    normalizeText(cleanTitle) === normalizeText(cleanCompany)
  ) {
    missingRequired.push('Role-Specific Job Title (cannot match company name only)');
  }

  if (!cleanCompany) {
    missingRequired.push('Hiring Company / Employer');
  }

  const wordCount = cleanDescription ? cleanDescription.split(/\s+/).length : 0;
  if (
    cleanDescription.length < MIN_DESCRIPTION_LENGTH ||
    wordCount < MIN_DESCRIPTION_WORDS ||
    GENERIC_DESCRIPTION_PATTERN.test(cleanDescription)
  ) {
    missingRequired.push(
      `Detailed Job Description (min ${MIN_DESCRIPTION_LENGTH} chars & ${MIN_DESCRIPTION_WORDS} words)`
    );
  }

  if (!isMultiRole && cleanRoles.length === 0) {
    missingRequired.push('Single Job Role (add 1 role to confirm single vacancy)');
  }

  if (!countryCodeOrName) {
    missingRequired.push('Country');
  }

  if (!input.datePosted && input.status !== 'published') {
    missingRequired.push('Publish Status / Date');
  }

  const missingRecommended: string[] = [];
  if (!input.city?.trim()) {
    missingRecommended.push('City / Locality');
  }
  if (!input.applicationDeadline) {
    missingRecommended.push('Application Deadline');
  }
  if (!input.salaryMin && !input.salaryMax) {
    missingRecommended.push('Numeric Salary Range');
  }
  if (!input.jobType?.trim()) {
    missingRecommended.push('Employment Type');
  }

  const isEligible =
    !isMultiRole && !isAmbiguousSingleVacancy && missingRequired.length === 0;

  return {
    isEligible,
    isMultiRole,
    isAmbiguousSingleVacancy,
    missingRequired,
    missingRecommended,
    factualDescription: cleanDescription,
    countryCodeOrName,
  };
}
