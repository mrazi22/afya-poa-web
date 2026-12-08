import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Architecture rules, as ESLint's own no-restricted-imports rule (no extra plugin).
//
// 1. A feature is imported only through its index.ts: "@/features/<area>/<feature>", never a file
//    inside it. Inside a feature, use relative imports.
// 2. The two themes never meet: patient code cannot import staff code, and staff code cannot
//    import patient code.
//
// A rule set in a later config block replaces the earlier one for the same files, so each block
// repeats the feature rule.
const featuresOnlyThroughIndex = {
  group: ["@/features/*/*/**"],
  message:
    "Import a feature only through its index.ts (for example @/features/patient/payment). Inside a feature use a relative import.",
};

const noStaffInPatient = {
  group: [
    "@/components/staff",
    "@/components/staff/**",
    "@/features/staff/**",
    "@/features/console/**",
    "@/styles/staff.css",
  ],
  message: "Patient code cannot import staff code: the two themes never meet.",
};

const noPatientInStaff = {
  group: [
    "@/components/patient",
    "@/components/patient/**",
    "@/features/patient/**",
    "@/styles/patient.css",
  ],
  message: "Staff code cannot import patient code: the two themes never meet.",
};

const restrict = (...patterns) => ({
  "no-restricted-imports": ["error", { patterns }],
});

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ["**/*.{ts,tsx,js,jsx,mjs}"],
    rules: restrict(featuresOnlyThroughIndex),
  },
  {
    files: [
      "features/patient/**",
      "components/patient/**",
      "app/(patient)/**",
    ],
    rules: restrict(featuresOnlyThroughIndex, noStaffInPatient),
  },
  {
    files: [
      "features/staff/**",
      "features/console/**",
      "components/staff/**",
      "app/(staff)/**",
      "app/(console)/**",
    ],
    rules: restrict(featuresOnlyThroughIndex, noPatientInStaff),
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
