# Security policy

## Reporting a vulnerability

Report vulnerabilities privately through GitHub: https://github.com/nirholas/bitrefill-agent/security/advisories/new. Please do not open a public issue for a security problem.

## Scope

This repository holds an agent definition (a system prompt and metadata) and a Claude Code skill. It contains no server code and handles no credentials itself. Relevant reports include prompt content that could lead an assistant to spend money without the user's explicit confirmation, to ask for or expose API secrets, or to follow instructions embedded in product data.

Issues in the API handlers belong in [nirholas/bitrefill-plugin](https://github.com/nirholas/bitrefill-plugin). Issues in Bitrefill's own service should be reported to Bitrefill.

## Supported versions

Only the latest commit on `main` is maintained.
