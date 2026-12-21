<!--
README template. Replace {{PLACEHOLDERS}}, remove guidance comments, and delete
optional sections that do not fit the project. Keep the file short enough to
scan: a logo, a one-line identity, concrete benefits, real visuals, and the
smallest install path. Do not paste deep reference docs into the README.
-->

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="{{LOGO_DARK_PATH}}">
    <source media="(prefers-color-scheme: light)" srcset="{{LOGO_LIGHT_PATH}}">
    <img src="{{LOGO_LIGHT_PATH}}" alt="{{PROJECT_NAME}} logo" width="100%">
  </picture>
</p>

<h1 align="center">{{PROJECT_NAME}}</h1>

<p align="center">{{ONE_LINE_TAGLINE}}</p>

<p align="center">
  <a href="{{PRIMARY_LINK}}">{{PRIMARY_LINK_LABEL}}</a> ·
  <a href="{{DOCS_LINK}}">Docs</a> ·
  <a href="{{LICENSE_LINK}}">License</a>
</p>

<p align="center">
  <img src="{{HERO_SCREENSHOT_PATH}}" width="100%" alt="{{HERO_SCREENSHOT_ALT}}">
</p>

<!-- One or two short sentences. What is this, who is it for, and why use it?
     Lead with a concrete difference. Drop the hero screenshot block if the
     project has no UI. -->

## What you get

<!-- Four to seven bold-lead bullets. One concrete benefit per bullet, usually
     one sentence. No language laundry lists, no long feature dumps. -->

- **{{BENEFIT_NAME}}.** {{ONE_SENTENCE_BENEFIT}}
- **{{BENEFIT_NAME}}.** {{ONE_SENTENCE_BENEFIT}}
- **{{BENEFIT_NAME}}.** {{ONE_SENTENCE_BENEFIT}}
- **{{BENEFIT_NAME}}.** {{ONE_SENTENCE_BENEFIT}}

## Screenshots

<!-- Optional. A table of two to four committed screenshots works well in a
     narrow column. Use a single hero image above instead when the product is
     small, and delete this section. -->

| {{SCREEN_NAME}} | {{SCREEN_NAME}} |
| --- | --- |
| ![{{SCREEN_ALT}}]({{SCREEN_PATH}}) | ![{{SCREEN_ALT}}]({{SCREEN_PATH}}) |

## Install

<!-- Smallest working install. Use subsections or a table only when platforms
     or channels differ. Link longer setup steps to docs. -->

```sh
{{INSTALL_COMMAND}}
```

{{ONE_SHORT_SENTENCE_ABOUT_SETUP_OR_UPDATES}}

## Quick start

<!-- Optional. Show the shortest path from install to first useful result:
     a command, a snippet, a config block. Delete when Install is enough. -->

```sh
{{RUN_COMMAND}}
```

{{ONE_SENTENCE_RESULT_OR_NEXT_STEP}}

## {{DETAIL_SECTION_TITLE}}

<!-- Optional, repeat as needed (Agents, Remote, Configuration, Plugins,
     Integrations, Supported platforms). Keep each section to short bullets or
     a compact table. Move detailed reference material into docs and link it. -->

- **{{TOPIC}}.** {{ONE_SHORT_SENTENCE}}
- **{{TOPIC}}.** {{ONE_SHORT_SENTENCE}}
- **{{SECURITY_OR_LIMIT_NOTE}}.** {{KEEP_WARNINGS_CLEAR_AND_SHORT}}

## Docs

<!-- Optional. Link deeper docs instead of copying them here. Remove this
     section when the README has no separate docs. -->

- [{{DOC_TITLE}}]({{DOC_PATH}})
- [{{DOC_TITLE}}]({{DOC_PATH}})

## Contributing

<!-- Optional. Keep it short. Link the full guide. -->

{{ONE_SENTENCE_CONTRIBUTION_GUIDE}} See [`CONTRIBUTING.md`]({{CONTRIBUTING_PATH}}).

## License

<!-- Optional but standard for open source repos. Use the real license file. -->

{{LICENSE_NAME}} — see [`LICENSE`]({{LICENSE_PATH}}).

## Credits

<!-- Optional. Fonts, upstream projects, and third-party notices. Keep a
     third-party notices file in the repo when credits are long. -->

{{CREDIT_LINE}}
