import hive from "eslint-config-hive/prettier";
import tseslint from "typescript-eslint";

export default [
    {
        ignores: ["dist/**"]
    },
    ...hive,
    ...tseslint.configs.recommended.map(config => ({
        ...config,
        files: ["types/**/*.ts"]
    })),
    {
        files: ["types/**/*.ts"],
        rules: {
            "@typescript-eslint/no-explicit-any": "off"
        }
    }
];
