import type { Config } from "jest";
import nextJest from "next/jest.js";

const createJestConfig = nextJest({
  dir: "./",
});

const config: Config = {
  coverageProvider: "v8",
  testEnvironment: "jsdom",
  testEnvironmentOptions: {
    customExportConditions: [""],
  },
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
    "^next/link$": "<rootDir>/test/mocks/next-link.tsx",
    "^next/image$": "<rootDir>/test/mocks/next-image.tsx",
    "^server-only$": "<rootDir>/test/mocks/server-only.ts",
  },
};

// next/jest loads next.config asynchronously, so the config is exported as a function.
export default createJestConfig(config);
