// Linter del kit (docs/arquitectura.md, «Calidad del kit»). Corre en la CI: npm run lint
// Revisa lo que es del carril A: el kit, sus páginas de prueba y sus herramientas. Las piezas tienen su propio dueño.
import js from "@eslint/js";
import globals from "globals";

// Reglas que encuentran fallas (variables sin definir o sin usar, comparaciones flojas). Las de puro estilo
// (prefer-const, no-useless-assignment) quedan apagadas: el kit declara varias variables por renglón a propósito.
const reglas = {
  ...js.configs.recommended.rules,
  "no-unused-vars": ["error", { args: "none", caughtErrors: "none", varsIgnorePattern: "^_", destructuredArrayIgnorePattern: "^_" }],
  "no-empty": ["error", { allowEmptyCatch: true }],
  "no-var": "error", "prefer-const": "off", "no-useless-assignment": "off", eqeqeq: ["error", "always", { null: "ignore" }],
  "no-implicit-globals": "error", "no-self-compare": "off",        // «x !== x» es la prueba de NaN del motor: a propósito
};
export default [
  { ignores: ["node_modules/**", "**/vendor/**", "**/armado/**", "plantilla/interactivos/kit/ollin/prototipo/**"] },
  { files: ["plantilla/interactivos/kit/**/*.js", "plantilla/interactivos/ollin/*.js", "plantilla/interactivos/maitl/*.js", "plantilla/interactivos/amatl/*.js", "plantilla/interactivos/por-que/*.js"],
    languageOptions: { ecmaVersion: "latest", sourceType: "module", globals: { ...globals.browser } }, rules: reglas },
  // arranque.js y tema.js van en <script> normal, antes que todo y para navegadores viejos: ES5 a propósito
  { files: ["plantilla/interactivos/kit/arranque.js", "plantilla/interactivos/kit/tema.js"],
    languageOptions: { ecmaVersion: "latest", sourceType: "script", globals: { ...globals.browser } }, rules: { ...reglas, "no-var": "off", "no-implicit-globals": "off" } },
  { files: ["plantilla/modelos/kit-instrumentos/fuentes/*.mjs", "eslint.config.js"],
    languageOptions: { ecmaVersion: "latest", sourceType: "module", globals: { ...globals.node, ...globals.browser } }, rules: reglas },     // las suites llevan funciones que corren en la página
];
