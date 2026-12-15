# AI-assisted contribution policy

This project permits AI-assisted development, provided that a human contributor
remains responsible for the result.

## Disclosure

Material use of an AI tool must be disclosed in the commit or pull request.
This includes generated or substantially AI-assisted code, tests,
documentation, research, or refactoring.

This project uses the following commit trailer:

```text
AI-Assisted-By: OpenCode with GPT-5.6 Luna
```

Other contributors may identify the tool and model they used in an equivalent
way. Routine autocomplete, spelling correction, and similar incidental
assistance do not require disclosure.

AI tools are not listed as authors or legal co-authors. Do not add
`Signed-off-by` or `Co-authored-by` lines for an AI tool. A human may add a
`Signed-off-by` line only when they personally make the applicable
certification.

## Human responsibility

The human contributor must:

- Understand the change well enough to explain and maintain it.
- Review generated output for correctness, security, and unintended behavior.
- Run the relevant tests, builds, and validation checks.
- Check dependencies, licenses, attribution, and provenance.
- Remove secrets, credentials, personal data, and private project information
  from prompts and generated artifacts.
- Be responsible for the final contribution and its license compliance.

AI output is treated as an untrusted suggestion, not as an authoritative source
or code review.

## Upstream boundaries

This repository is an independent project. AI tools and automation must not
open issues, pull requests, or commits against Firebot, Oceanity, or other
upstream repositories on behalf of this project. Any upstream communication
requires an explicit, separate human decision.

## Review standard

AI-assisted changes are reviewed under the same standards as every other
change. A disclosure does not replace review, testing, security analysis, or
license analysis, and it is not a reason to reject an otherwise maintainable
contribution.
