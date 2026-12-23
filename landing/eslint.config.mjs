import recommendedIncremental from "eslint-config-agent/recommended-incremental";

export default [
  { ignores: ["dist/**", ".astro/**"] },
  ...recommendedIncremental,
];
