# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-08

### Added

- Closest food targeting using Manhattan distance (`moveLogic.js`)
- Head-to-head collision avoidance against equal or longer opponent snakes (`moveLogic.js`)
- GitHub Pull Request template (`.github/pull_request_template.md`)
- EditorConfig rules (`.editorconfig`)
- Prettier code formatting with default options and `.prettierignore`
- ESLint configuration (`.eslintrc.json`, `.eslintignore`) with `eslint-config-prettier`, `eslint-plugin-sonarjs`, `eslint-plugin-unicorn`, and `eslint-plugin-eslint-comments`
- `CHANGELOG.md` to track project releases

### Changed

- Migrated `index.js` and `moveLogic.js` to ES Modules (`import`/`export`) to match `package.json`
- Formatted and linted the entire codebase (`index.js`, `moveLogic.js`, `server.js`) with zero ESLint errors
