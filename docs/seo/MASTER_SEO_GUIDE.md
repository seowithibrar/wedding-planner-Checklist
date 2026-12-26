# Master framework for multi-website SEO research, content planning, production, and publishing

- **Version:** 1.0
- **Purpose:** A reusable operating framework for Claude Code and human SEO teams.
- **Primary rule:** Use verified website data and page intent to decide what to create, what to update, and where each piece of content belongs.

## 1. What this system does

This system separates two questions that are often mixed together:

1. **Where does content belong?** Answered by the website inventory, URL architecture, page types, and keyword-to-URL map.
2. **What should the content say?** Answered by search data, content briefs, entity coverage, audience needs, source research, and editorial rules.

The system combines these inputs without treating any one file as the whole truth.

### Core operating principles

- Keep a separate configuration and evidence set for every website.
- Reuse the workflow, templates, and quality checks across websites.
- Do not reuse another site's keywords, entities, audience assumptions, or page architecture without validation.
- Treat sitemap URLs as an inventory, not proof that a page is useful, indexed, canonical, or performing.
- Treat keyword tools and semantic briefs as research inputs, not instructions to repeat every phrase.
- Preserve useful existing content and URLs unless evidence supports a change.
- Do not invent product features, tools, downloads, prices, statistics, credentials, testimonials, or business claims.
- Make every page serve a clear primary intent and have a defined role in the site architecture.
- Separate verified facts, source-derived statements, recommendations, and assumptions.

## 2. Recommended project folder structure

Use this structure inside each website's repository. The framework itself can be copied to other projects; each site's data must remain separate.

```text
project-root/
├── CLAUDE.md
├── docs/
│   └── seo/
│       ├── MASTER_SEO_GUIDE.md
│       ├── SITE_PROFILE.md
│       ├── WEBSITE_ARCHITECTURE.md
│       ├── URL_INVENTORY.csv
│       ├── GSC_PERFORMANCE.md
│       ├── KEYWORD_TO_URL_MAP.csv
│       ├── ENTITY_SEMANTIC_MAP.md
│       ├── CONTENT_STANDARDS.md
│       ├── INTERNAL_LINKING_GUIDE.md
│       ├── TECHNICAL_SEO_RULES.md
│       ├── CONTENT_PUBLISHING_GUIDE.md
│       ├── CHANGELOG.md
│       └── briefs/
│           ├── homepage.md
│           ├── tools-hub.md
│           ├── checklist-hub.md
│           ├── individual-page-template.md
│           └── article-brief-template.md
├── research/
│   ├── raw/
│   ├── processed/
│   └── source-notes/
├── content/
│   ├── drafts/
│   ├── reviewed/
│   └── published/
└── reports/
    ├── audits/
    └── content-validation/
```

Do not create empty files merely to match this tree. Create each file when its source data is available and its purpose is clear.

## 3. Source-of-truth hierarchy

Claude Code must use the following precedence when sources disagree.

| Priority | Source | What it can establish | What it cannot establish alone |
| --- | --- | --- | --- |
| 1 | Current live website and repository | Existing page content, templates, functionality, navigation, implementation | Search demand or performance |
| 2 | Current Google Search Console exports | Impressions, clicks, CTR, average position, queries, pages, dates, dimensions | Why a page ranks or what a tool does |
| 3 | Current XML sitemap | URLs submitted in the sitemap, sitemap last-modified values if present | Indexing, canonical status, page quality, traffic |
| 4 | Verified product/tool documentation | Actual features, inputs, outputs, limitations | Search demand |
| 5 | Content assignment or editorial brief | Requested topic, primary keyword, entities, questions, style constraints | Whether the proposed outline fits the site's existing architecture |
| 6 | Reliable external research | Facts, definitions, regulations, current references | Site-specific performance |
| 7 | SEO tool suggestions | Candidate keywords, clusters, related terms, estimated metrics | Actual Google performance or guaranteed ranking |

If sources conflict, record the conflict in the research notes. Do not silently choose one or invent a reconciliation.

### Evidence labels

Use these labels in briefs and reports:

- **Verified:** directly checked in a current source.
- **Source-provided:** supplied in a user file or brief but not independently verified.
- **Observed:** found on the live website or in the repository.
- **Inferred:** a reasonable interpretation of available evidence.
- **Proposed:** a recommendation awaiting approval or implementation.
- **Unknown:** evidence is not available.

## 4. Site-specific configuration

Complete `SITE_PROFILE.md` separately for every website.

```yaml
site_name: ""
domain: ""
primary_market: ""
primary_language: ""
additional_languages: []
business_model: ""
website_purpose: ""
target_audiences: []
main_topics: []
conversion_goals: []
cms: ""
repository_location: ""
analytics_sources:
  google_search_console: ""
  ga4: ""
  other: []
known_constraints: []
last_verified: ""
```

### Required site profile notes

Document:

- What the website offers and who it serves.
- Geographic and language markets.
- Main categories, tools, services, products, or resources.
- Conversion actions.
- Content formats actually supported.
- Claims that require evidence or approval.
- Known technical, legal, brand, and editorial restrictions.

Do not fill unknown fields with assumptions. Mark them Unknown and request the missing information when it affects the work.

## 5. Website discovery and URL inventory

Before writing or restructuring content, inspect the live website, repository, and available sitemap.

Create `WEBSITE_ARCHITECTURE.md` and `URL_INVENTORY.csv`.

### URL inventory fields

```csv
url,language,page_type,parent_url,topic,primary_intent,primary_keyword,status,indexability,canonical,traffic_evidence,action,notes
```

Use controlled page types where possible:

- Homepage
- Hub or category
- Tool
- Checklist or template
- Blog article
- Service or product
- About
- Contact
- Legal
- Utility or system page

Use controlled actions:

- Keep
- Update
- Merge
- Redirect
- Noindex
- Investigate
- Create

Do not recommend a redirect, deletion, or noindex action based only on a sitemap. Verify the page, canonical, backlinks where available, GSC performance, and internal links first.

### Architecture map

For each section, document:

- Parent hub.
- Child pages.
- Primary topic and intent.
- Main conversion or next action.
- Relevant supporting pages.
- Pages that may overlap.
- Language equivalents, if any.

## 6. Search performance analysis

Use Google Search Console exports with their date range and filters recorded.

### Minimum GSC fields

Where available, retain:

- Page
- Query
- Clicks
- Impressions
- CTR
- Average position
- Date range
- Country
- Device
- Search appearance
- Search type
- Applied filters

Do not combine exports with different date ranges or filters without clearly documenting the difference.

### Analysis workflow

1. Confirm export date range, search type, property, and filters.
2. Check whether the export is page-level, query-level, or dimension-level.
3. Identify pages with meaningful impressions but weak clicks or CTR.
4. Identify queries with impressions that are relevant to the page.
5. Find queries appearing against multiple URLs.
6. Compare page intent with the actual queries.
7. Separate brand, non-brand, informational, commercial, and navigational queries where possible.
8. Flag low-volume data and sampling or export limitations.
9. Recommend actions with evidence and confidence levels.

### Do not overinterpret average position

Average position is an aggregate metric. It varies by query, location, device, and time. Do not describe it as a fixed ranking for every search.

### Opportunity categories

- **Improve snippet:** relevant impressions, weak CTR, title or description may not match intent.
- **Improve content:** relevant queries and impressions, but page coverage may be incomplete.
- **Improve internal links:** useful page is poorly connected to relevant hubs.
- **Intent mismatch:** queries indicate a different need from the current page.
- **Cannibalization review:** multiple URLs receive similar queries; investigate before changing anything.
- **New page candidate:** a distinct intent is not adequately served by an existing page.
- **Monitor:** insufficient evidence for a change.

## 7. Keyword-to-URL ownership

Maintain `KEYWORD_TO_URL_MAP.csv`.

```csv
primary_topic,primary_keyword,secondary_topics,target_url,page_type,intent,related_urls,overlap_risk,evidence,status
```

### Mapping rules

- Assign one clear primary intent to each indexable page.
- A page may naturally rank for many related queries; do not create one page per keyword variation.
- Use a new URL only when the intent is meaningfully distinct and the site needs a dedicated resource.
- If an existing URL already serves the intent, assess it for an update before creating another page.
- Do not force a keyword into a page when the page cannot satisfy the searcher's need.
- Keep tool pages focused on using the tool and understanding its output.
- Keep hub pages focused on discovery, comparison, and navigation across related resources.
- Keep articles focused on answering a defined informational question or topic.
- Keep checklist pages focused on actionable tasks for a defined timeline, event type, or audience.

### Cannibalization review

Before creating or substantially updating a page, compare:

- Existing URLs targeting the same topic.
- GSC queries shared by those URLs.
- Their page types and search intents.
- Their unique value and content.
- Internal links and canonical signals.

Do not merge pages merely because they share a keyword. Merge only when their intent and value substantially overlap and the evidence supports consolidation.

## 8. Entity and semantic coverage

Maintain `ENTITY_SEMANTIC_MAP.md` per website and topic cluster.

For each entity or concept, record:

| Field | Description |
| --- | --- |
| Entity | Name of the person, place, concept, product, tool, or organization |
| Entity type | Person, organization, product, concept, event, location, etc. |
| Relationship | How it relates to the main topic |
| Supporting source | Where the information came from |
| Target pages | Pages where it is genuinely relevant |
| Verification | Verified, source-provided, inferred, or unknown |

### Semantic writing rules

- Use related terms when they improve clarity and coverage.
- Answer the reader's question directly.
- Explain relationships between entities accurately.
- Use specific examples only when they are true and relevant.
- Do not repeat every supplied phrase to meet a density target.
- Do not add competitor names simply because they appear in a keyword or entity list.
- Do not invent relationships, affiliations, endorsements, or product capabilities.
- Keep terminology consistent across related pages.

A semantic brief is a coverage aid, not a keyword-stuffing checklist.

## 9. Content brief system

Every page must have a brief before drafting, except for small approved edits.

### Standard page brief

```markdown
# Page Content Brief

## Page identity
- Existing URL:
- Page type:
- Language:
- Parent hub:
- Proposed action: Keep / Update / Merge / Create
- Current page status:

## Search intent
- Primary intent:
- User's main question:
- Desired outcome:
- Secondary intents:

## Keyword ownership
- Primary keyword:
- Secondary keywords:
- Related queries:
- Queries to avoid targeting on this page:
- Potential overlap pages:

## Audience
- Intended reader:
- Knowledge level:
- Location or market:
- Relevant constraints:

## Evidence and sources
- User-provided files:
- Live page observations:
- GSC evidence:
- External sources:
- Facts requiring verification:
- Unknowns:

## Content plan
- Proposed H1:
- Proposed headings:
- Required answers:
- Entities and concepts:
- Examples:
- Tables or lists:
- Relevant tools or resources:
- Internal links:

## Editorial requirements
- Language:
- Tone:
- Reading level:
- Required terminology:
- Claims to avoid:
- Calls to action:

## Metadata
- SEO title:
- Meta description:
- Suggested slug:
- Canonical recommendation, if verified:

## Validation
- Intent satisfied:
- Facts verified:
- Existing useful content preserved:
- Duplication checked:
- Internal links checked:
- Schema eligibility checked:
- Final reviewer:
```

### Outline creation rules

1. Read the assignment's topic, keyword, entities, questions, and writing instructions.
2. Do not automatically follow an old outline when the user asks for a new one.
3. Inspect the current page and URL inventory.
4. Compare the topic with existing pages and GSC evidence.
5. Build a new outline around the intended reader journey.
6. Explain where each section belongs and what it must answer.
7. Assign internal links to existing relevant URLs.
8. Flag unsupported requirements, such as a PDF download that has not been verified.

## 10. Page-type content standards

### Homepage

**Purpose:** communicate the website's broad purpose and direct users to the most useful hubs and resources.

Recommended components:

- Clear value proposition and primary CTA.
- Short explanation of the website's main offering.
- Main hubs or categories.
- Selected tools or resources.
- Selected guides or popular content.
- Trust and ownership information where verified.
- Relevant FAQs, only where useful.
- Final next-step CTA.

Do not turn the homepage into a full copy of every tool, checklist, or article.

### Hub or category page

**Purpose:** help users discover and choose relevant child resources.

Include:

- Clear category definition.
- Who the resources are for.
- How to choose the right resource.
- Organized links or cards to child pages.
- Brief descriptions that distinguish each option.
- Links to useful supporting guides.

Avoid writing the full content of every child page on the hub.

### Tool page

**Purpose:** help a user understand and use a real working tool.

Include only verified:

- Tool purpose.
- Inputs and controls.
- Step-by-step usage.
- Outputs and how to interpret them.
- Limitations and assumptions.
- Relevant examples.
- FAQs.
- Related tools and guides.

Never claim a feature works until it has been inspected or tested.

### Checklist or template page

**Purpose:** provide actionable tasks for a defined situation or timeline.

Include:

- Who should use it.
- When to use it.
- Tasks grouped in a logical sequence.
- Deadlines or timing where appropriate.
- Optional versus required tasks.
- Printable or downloadable options only if they exist and work.
- Links to related tools and checklists.

### Blog article

**Purpose:** answer a defined informational or research intent.

Include:

- Direct introduction that reflects the article's coverage.
- Logical heading sequence.
- Practical explanations and examples.
- Reliable sources for factual claims.
- Relevant internal links.
- FAQs where they answer real questions.
- A conclusion that gives a useful next step.

## 11. Internal linking system

Maintain `INTERNAL_LINKING_GUIDE.md`.

### Linking principles

- Link from hubs to their relevant child pages.
- Link from child pages back to their parent hub where useful.
- Link between articles and tools when the tool genuinely helps the reader.
- Link between related articles when the relationship is clear.
- Use descriptive anchor text that explains the destination.
- Avoid repetitive exact-match anchors.
- Do not add links solely to increase link count.
- Check that every important page is reachable through useful internal links.

### Suggested relationship model

```text
Homepage
  ├── Main hubs
  │    ├── Individual tools
  │    ├── Checklists and templates
  │    └── Supporting guides
  └── Selected important resources

Blog hub
  └── Articles
       ├── Relevant tools
       ├── Relevant checklists
       └── Related articles
```

Adapt the model to the actual website. Do not create sections that do not exist.

## 12. Multilingual and international SEO

Use this module only when the website has multiple languages or markets.

For each language version, record:

- URL.
- Language and regional targeting, where applicable.
- Equivalent page in other languages.
- Canonical URL.
- Hreflang annotations.
- Indexability.
- Sitemap inclusion.

### Migration safeguards

- Do not remove language folders in bulk.
- Export current URL performance before changes.
- Identify pages with clicks, impressions, backlinks, and internal links.
- Map every changed URL to the correct replacement.
- Use relevant redirects only when a genuine replacement exists.
- Update canonical and hreflang relationships.
- Update internal links and XML sitemaps.
- Test redirects and status codes.
- Monitor indexing and traffic after release.

A language selector change is not, by itself, a complete multilingual SEO migration plan.

## 13. Technical SEO validation

Check technical elements that are relevant to the page and implementation.

### Page-level checks

- HTTP status and redirect chain.
- Indexability and robots directives.
- Canonical target.
- Title and meta description.
- One clear primary H1.
- Heading hierarchy.
- Internal links.
- Image alt text where meaningful.
- Mobile usability.
- Page performance.
- Structured data validity and eligibility.

### Structured data rules

- Use only schema types that accurately describe visible page content.
- Ensure structured data matches the page.
- Do not invent ratings, reviews, prices, availability, authorship, or dates.
- Validate the implementation.
- Do not promise rich results; eligibility does not guarantee display.

## 14. Writing and editorial rules

- Write for the intended audience and page intent.
- Use plain, direct language.
- Prefer active voice.
- Remove filler and repeated explanations.
- Answer questions near the headings that ask them.
- Use precise nouns instead of unclear pronouns where ambiguity is possible.
- Keep lists parallel in grammar and structure.
- Define abbreviations on first use when they will be used later.
- Bold useful answers sparingly, not keywords for SEO.
- Use facts and examples that can be supported.
- State uncertainty where evidence is incomplete.
- Do not fabricate expert quotes, research, statistics, citations, or first-hand experience.
- Do not copy competitor wording.
- Do not add generic FAQs that do not help the reader.
- Do not write to an arbitrary word count. Cover the topic fully without padding.

### Source handling

For every externally sourced factual claim:

- Record the source URL and publication or update date where available.
- Prefer primary and authoritative sources.
- Check that the source supports the exact claim.
- Do not cite a source that was not reviewed.
- Distinguish editorial recommendations from sourced facts.

## 15. Claude Code operating workflow

Claude Code must follow this sequence for each content task.

### Phase A — Understand the request

1. Identify the requested website, page, language, and deliverable.
2. Read `CLAUDE.md` and the relevant files in `docs/seo/`.
3. Identify missing inputs that could change the outcome.
4. Do not assume a file from another website applies.

### Phase B — Discover

1. Inspect the repository and current page implementation.
2. Read the relevant sitemap and URL inventory.
3. Inspect the current target page.
4. Review relevant GSC exports and their date ranges.
5. Review the content assignment or brief.
6. Record evidence, unknowns, and conflicts.

### Phase C — Plan

1. Confirm the page's primary intent.
2. Confirm the existing or proposed URL.
3. Review keyword ownership and overlapping pages.
4. Build the page brief and new outline.
5. Identify internal links and factual sources.
6. Present high-impact URL, redirect, deletion, or migration decisions for approval.

### Phase D — Draft

1. Write to the approved brief.
2. Use only verified functionality and supported claims.
3. Preserve useful existing content when updating.
4. Keep content distinct from sibling pages.
5. Add metadata and internal-link recommendations.

### Phase E — Validate

1. Check intent and audience fit.
2. Check factual accuracy and source support.
3. Check keyword and entity coverage naturally.
4. Check duplication and cannibalization risk.
5. Check headings, links, metadata, and schema.
6. Check language and brand requirements.
7. Produce a validation report with unresolved issues.

### Phase F — Publish

1. Do not publish, overwrite, delete, redirect, or alter production settings without explicit authorization.
2. Save drafts in the agreed location.
3. Confirm the target URL and page type.
4. After approval, publish through the authorized workflow.
5. Verify the live page, canonical, status code, links, and sitemap.
6. Record the change in `CHANGELOG.md`.

### Phase G — Monitor

1. Record publication or update date.
2. Compare GSC performance using consistent date ranges.
3. Check indexing and technical status.
4. Review query changes and page overlap.
5. Recommend further changes only when evidence supports them.

## 16. Required output for every content task

Claude Code should return:

1. **Task summary:** what was requested.
2. **Target page:** existing or proposed URL.
3. **Evidence reviewed:** files, live pages, GSC date range, and other sources.
4. **Intent and keyword ownership:** primary intent and supporting topics.
5. **Content brief and outline:** approved structure.
6. **Draft:** complete content in the requested language.
7. **Internal links:** destination URLs and suggested anchor text.
8. **Metadata:** title and description.
9. **Validation report:** passed checks, failed checks, and unknowns.
10. **Publishing instruction:** exact destination and whether approval is required.

Never claim that content is published when only a draft has been created.

## 17. Approval gates

Require human approval before:

- Deleting or redirecting a URL.
- Merging pages.
- Changing language or URL architecture.
- Replacing substantial existing content.
- Publishing to production.
- Changing canonical or hreflang implementation.
- Adding claims about a product, service, tool, or organization that lack evidence.
- Making changes that could affect traffic or conversions.

Routine draft creation, internal analysis, and non-destructive recommendations may proceed without a production approval.

## 18. Quality scorecard

Use a pass / needs review / fail status. Do not invent a numeric SEO score.

| Area | Pass condition |
| --- | --- |
| Intent | Page directly satisfies its primary search intent |
| URL | Existing or proposed URL is justified |
| Evidence | Claims and decisions have traceable support |
| Accuracy | No invented facts or tool features |
| Originality | No copied or unnecessary duplicated content |
| Coverage | Important user questions and relevant entities are addressed |
| Readability | Clear, direct, well-organized writing |
| Internal links | Links are relevant and destinations verified |
| Metadata | Accurate and aligned with page content |
| Technical | Relevant technical checks pass |
| Language | Correct language and market conventions |
| Publishing | Correct destination and approval status recorded |

## 19. Changelog template

Append an entry for each meaningful change.

```markdown
## YYYY-MM-DD — Short change title

- Website:
- URL:
- Change type: New / Update / Merge / Redirect / Technical
- Reason:
- Evidence:
- Files changed:
- Approval:
- Publication status:
- Validation:
- Follow-up date:
```

## 20. Website-specific application: WeddingPlanningChecklists.org

The following is an example of how to apply the reusable framework to the current website. It is not a universal structure for other websites.

### Observed sitemap groups

The supplied sitemap includes:

- Homepage and informational pages.
- Blog hub and blog articles.
- Checklist pages.
- Tool pages.
- English, Arabic, and Spanish URL variants for some sections.

### Example architecture

```text
/
├── /about-us
├── /blog
│    └── individual articles
├── /checklists
│    └── individual checklist pages
├── /tools
│    └── individual tool pages
├── /contact
├── /privacy-policy
└── /terms-of-service
```

This is a simplified grouping of the supplied sitemap, not a claim that every URL has been inspected or that all pages are indexed.

### Example page roles

| Page group | Main role | Content boundary |
| --- | --- | --- |
| Homepage | Broad wedding planning resource entry point | Introduce key resources; do not reproduce every tool |
| `/blog/` | Article discovery | Organize and link to articles |
| `/checklists/` | Checklist discovery | Help users choose a checklist |
| Individual checklist | Actionable tasks for a specific timeline or wedding type | Focus on its own checklist intent |
| `/tools/` | Tool discovery | Explain and link to available tools |
| Individual tool | Use a specific tool | Describe verified inputs, outputs, and instructions |
| Blog article | Answer a topic-specific question | Link to relevant tools and checklists without replacing them |

### Important content decisions

- The homepage should introduce the website's main planning resources and direct visitors to the appropriate hub.
- The tools hub should describe the available tools at directory level.
- Individual tool pages should explain their own actual functionality.
- Checklist pages should own their specific checklist use cases.
- Blog articles should answer their distinct informational topics.
- The existing article `/blog/the-ultimate-wedding-planning-checklists-guide-for-a-stress-free-wedding` should be reviewed against its current content, GSC data, and neighboring checklist pages before its outline or content is replaced.
- Arabic and Spanish URL variants should be assessed as a separate multilingual SEO workstream.

### Important limitation

The sitemap establishes the presence of URLs in the submitted sitemap. It does not verify every page's live content, functionality, index status, canonical, traffic, or language quality. Inspect those before making implementation decisions.

## 21. Starter CLAUDE.md instructions

Copy the following into the website repository's root `CLAUDE.md` file.

```markdown
# SEO Content Operating Instructions

Before starting any SEO or content task:

1. Read `docs/seo/MASTER_SEO_GUIDE.md`.
2. Read `docs/seo/SITE_PROFILE.md`.
3. Read the relevant architecture, keyword map, content standards, and page brief.
4. Inspect the existing page and repository before proposing a rewrite.
5. Use only the data and sources relevant to this website.
6. Do not invent facts, tool features, statistics, downloads, or claims.
7. Do not create a new URL before checking the existing URL inventory.
8. Do not change production pages, redirects, canonicals, hreflang, or sitemap settings without approval.
9. Keep page intent distinct across the homepage, hubs, tools, checklists, and articles.
10. Produce a content brief, draft, internal links, metadata, and validation report.
11. Mark unknown information as unknown and list what must be verified.
12. Never claim a page has been published unless publication has been confirmed.

Follow the phase sequence in the Master SEO Guide:
Understand → Discover → Plan → Draft → Validate → Approve → Publish → Monitor.
```

## 22. First implementation checklist

For each new website:

- [ ] Create the project folder structure.
- [ ] Complete `SITE_PROFILE.md`.
- [ ] Add the current XML sitemap.
- [ ] Build and verify the URL inventory.
- [ ] Add GSC exports with date ranges and filters.
- [ ] Build the keyword-to-URL map.
- [ ] Document page types and site architecture.
- [ ] Add the site's editorial and brand rules.
- [ ] Map entities and supporting sources.
- [ ] Create briefs for priority pages.
- [ ] Add the root `CLAUDE.md`.
- [ ] Run discovery before drafting.
- [ ] Review the first brief and draft manually.
- [ ] Approve production changes.
- [ ] Record changes and monitor performance.

## Final operating rule

One reusable workflow, separate evidence and strategy for every website.

The framework can be reused. The site profile, sitemap, GSC data, keyword ownership, entity map, content briefs, and publishing decisions must be specific to each website.
