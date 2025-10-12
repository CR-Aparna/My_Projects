import { z } from "zod";
import { toNumber } from "./helpers";

// validation schema for registration
export const registerSchema = z.object({
  loanAmount: z.preprocess(
    toNumber,
    z
      .number({ invalid_type_error: "Loan amount must be a number" })
      .int("Loan amount must be an integer")
      .min(50, "Minimum is $50")
      .max(1_000_000_000, "Maximum is $1 billion")
      .optional()
      .refine((val) => val !== undefined, {
        message: "Loan amount is required",
      })
  ),

  previousDues: z.preprocess(
    toNumber,
    z
      .number({ invalid_type_error: "Previous dues must be a number" })
      .int("Previous dues must be an integer")
      .min(0, "Cannot be negative")
      .max(1_000_000_000, "Maximum is $1 billion")
      .optional()
      .refine((val) => val !== undefined, {
        message: "Previous dues is required",
      })
  ),

  pledgedValue: z.preprocess(
    toNumber,
    z
      .number({ invalid_type_error: "Pledged value must be a number" })
      .int("Pledged value must be an integer")
      .min(50, "Minimum is $50")
      .max(1_000_000_000, "Maximum is $1 billion")
      .optional()
      .refine((val) => val !== undefined, {
        message: "Pledged value is required",
      })
  ),

  loanReason: z.string().min(1, "Loan reason is required"),

  job: z.string().min(1, "Job is required"),

  yearOfExperience: z.preprocess(
    toNumber,
    z
      .number({ invalid_type_error: "Years of experience must be a number" })
      .min(0, "Cannot be negative")
      .max(99.9, "Max is 99.9 years")
      .refine(
        (val) => /^\d+(\.\d{1})?$/.test(String(val)),
        "Can have at most 1 decimal place"
      )
      .optional()
      .refine((val) => val !== undefined, {
        message: "Years of experience is required",
      })
  ),

  derogatoryReports: z.preprocess(
    toNumber,
    z
      .number({ invalid_type_error: "Must be a number" })
      .int("Must be an integer")
      .min(0)
      .max(1000)
      .optional()
      .refine((val) => val !== undefined, {
        message: "Derogatory reports is required",
      })
  ),

  delinquencies: z.preprocess(
    toNumber,
    z
      .number({ invalid_type_error: "Must be a number" })
      .int("Must be an integer")
      .min(0)
      .max(1000)
      .optional()
      .refine((val) => val !== undefined, {
        message: "Delinquencies is required",
      })
  ),

  oldestCredit: z.preprocess(
    toNumber,
    z
      .number({ invalid_type_error: "Must be a number" })
      .int("Must be an integer")
      .min(0)
      .max(500)
      .optional()
      .refine((val) => val !== undefined, {
        message: "Oldest credit is required",
      })
  ),

  recentEnquiries: z.preprocess(
    toNumber,
    z
      .number({ invalid_type_error: "Must be a number" })
      .int("Must be an integer")
      .min(0)
      .max(100)
      .optional()
      .refine((val) => val !== undefined, {
        message: "Recent enquiries is required",
      })
  ),

  openAccounts: z.preprocess(
    toNumber,
    z
      .number({ invalid_type_error: "Must be a number" })
      .int("Must be an integer")
      .min(0)
      .max(50)
      .optional()
      .refine((val) => val !== undefined, {
        message: "Open accounts is required",
      })
  ),

  debtToIncome: z.preprocess(
    toNumber,
    z
      .number({ invalid_type_error: "Must be a number" })
      .positive("Must be positive")
      .max(1000)
      .refine(
        (val) => /^\d+(\.\d{1,2})?$/.test(String(val)),
        "Can have at most 2 decimal places"
      )
      .optional()
      .refine((val) => val !== undefined, {
        message: "Debt to income is required",
      })
  ),
});
