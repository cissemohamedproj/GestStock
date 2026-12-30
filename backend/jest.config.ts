
import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",

  testEnvironment: "node",

  roots: ["<rootDir>/tests"],

  testMatch: [
    "**/*.test.ts",
    "**/*.spec.ts"
  ],

  clearMocks: true,

  restoreMocks: true,

  coverageDirectory: "coverage",

  collectCoverageFrom: [
    "src/**/*.ts",
    "!src/server.ts",
    "!src/config/**"
  ],

  testTimeout: 10000,
};

export default config;
