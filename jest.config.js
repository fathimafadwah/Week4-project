/** @type {import('jest').Config} */
const config = {
  clearMocks: true,
  collectCoverage: true,
  coverageDirectory: "coverage",
  preset: "ts-jest/presets/default-esm",
  testEnvironment: "node",
  extensionsToTreatAsEsm: [".ts"],
  testPathIgnorePatterns: ["/node_modules/", "/dist/", "/js/"],
  modulePathIgnorePatterns: ["/dist/", "/js/"],

  moduleNameMapper: {
    "^@components/(.*)\\.js$": "<rootDir>/src/components/$1.ts",
    "^@utils/(.*)\\.js$": "<rootDir>/src/utils/$1.ts",
    "^@pages/(.*)\\.js$": "<rootDir>/src/pages/$1.ts",
    "^@components/(.*)$": "<rootDir>/src/components/$1",
    "^@utils/(.*)$": "<rootDir>/src/utils/$1",
    "^@pages/(.*)$": "<rootDir>/src/pages/$1",

    "^(\\.{1,2}/.*)\\.js$": "$1",
  },

  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        useESM: true,
      },
    ],
  },
};

export default config;
