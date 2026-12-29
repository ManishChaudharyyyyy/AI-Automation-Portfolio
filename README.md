# Manish Chaudhary | AI automation & API integrations

I build workflows that connect customer messages, creator research and business records. I’m a B.Tech CSE student specializing in AI and machine learning at IILM University, Greater Noida, available for remote, part-time internships.

[LinkedIn](https://www.linkedin.com/in/manish-chaudhary-153538226/) · [GitHub](https://github.com/ManishChaudharyyyyy)

## Try the Reels demo

Download the repository, extract it and open [reels/index.html](reels/index.html) in a browser. No API keys or login required. Try **#makeup** at 10,000 views, then lower the minimum to 8,000. A second creator appears with a spoken hook and no opening text. Download the shortlist to inspect the field mapping.

## Watch the workflows

These silent animations use fictional data. Select a video below and download it if your browser does not preview MP4 files.

| Project | What the walkthrough shows | Video |
| --- | --- | --- |
| Beyond24 Labs | A patient messages three clinics at night. The assistant uses clinic hours and illustrates a proposed urgent handoff. | [24 seconds](assets/clinic.mp4) |
| Reel Finder Bot | A screenshot becomes a shortlist of shopping links. | [20 seconds](assets/reel-finder.mp4) |
| Luerist | A product enquiry triggers a stock lookup and a draft reply. | [20 seconds](assets/luerist.mp4) |
| Creator discovery | A hashtag search becomes a list of clips and opening hooks. | [20 seconds](assets/creator-discovery.mp4) |

## Reel Finder Bot

My independent Instagram test project helps a viewer find a product from a screenshot. A Next.js webhook acknowledges the message and a Netlify background function handles image processing. Gemini locates the product, then Google Lens via SerpApi looks for similar listings.

```mermaid
flowchart TD
 A[Instagram DM] --> B[Verify webhook]
 B --> C[Acknowledge receipt]
 B --> D[Background image processing]
 D --> E{Product located?}
 E -->|Yes| F[Search cropped image]
 E -->|Timeout| G[Search original image]
 F --> H[Return product cards]
 G --> H
```

The search can return similar items. A match does not establish an exact product identity.

## How the Reels workflow worked

I used Apify and Airtable to find creators in a niche and compare how their Reels opened. A creator could appear in multiple Reels, so the demo keeps distinct clips and removes repeated Reel IDs.

```mermaid
flowchart TD
 A[Category and hashtags] --> B[Apify discovery]
 B --> C{Meets criteria?}
 C -->|No| D[Skip]
 C -->|Yes| E[Reel and creator details]
 E --> F[Frame text via OCR]
 E --> G[Speech transcription]
 E --> H[Video format]
 F --> I[Airtable review]
 G --> I
 H --> I
```

The original export was lost. This diagram is from memory. The [JavaScript reconstruction](reels/demo.js) uses fictional metadata, preset format labels and timed text. It filters records and assembles a sample Airtable payload locally. The three-second window and view thresholds are demo choices. Live collection, OCR, transcription, video classification and Airtable writes are outside this demo.

Run `node reels/test.js` for six checks. A future integration should keep the Reel ID, creator ID, source URL and extraction timestamps so reviewers can trace each hook to the source.

### Separate CreatorLead implementation

The [23-node export](workflows/creator-discovery.json) plans Brave searches or accepts manual imports, normalizes handles, checks existing Google Sheets rows and separates new leads from search logs. Search parsing depends on a separate helper that is absent here. The destination worksheet and field mapping for new leads need configuration. This snapshot does not perform outreach.

## Luerist email automation

My role covered automation, APIs and database handling. I built a five-module Make scenario for a cosmetics brand. A webhook receives an event, Airtable supplies matching records, Gemini generates text, a pattern parser extracts the required output and an HTTP module posts to a mailbox endpoint.

The scenario screenshot establishes the module sequence. Delivery rates and time savings were not measured here. The public version omits the endpoint, customer records and internal prompts.

## Beyond24 Labs WhatsApp prototype

Our team contacted 200+ clinics, and I discussed the prototype with a doctor. The business question is whether a useful after-hours reply helps a patient get a callback before moving on to another clinic. A trial would measure time to first useful reply, booking rate and acknowledged urgent handoffs. There are no patient trial results yet.

The [intake workflow](workflows/clinic-intake.json) connects WhatsApp to Google Sheets, Gemini, conversation memory and a separate [staff alert workflow](workflows/staff-alert.json). A second agent prepares summaries. The [scheduled follow-up](workflows/clinic-follow-up.json) includes checks for due dates, booking status and recent replies.

### What I would verify before deployment

| Finding in the original export | Acceptance test |
| --- | --- |
| The summary and send route bypasses the eligibility filter. | Due, unbooked, opted-in test contacts with no recent reply may proceed. Booked, opted-out and future records must stop. |
| A lookup selects the first item and the sender has a fixed recipient. | Process two fictional contacts together and verify each draft belongs to its own contact. Block missing or ambiguous matches. |
| The alert workflow contains a fixed urgent example. | Use only facts from the incoming message. Deliver internal details only to a verified staff destination and confirm success before reporting an alert. |
| A repeated run could send another message. | Check the last successful send, a per-event identifier and an attempt limit before retrying. |

All four JSON files are **disabled architecture snapshots**. They preserve the original wiring for review, including the issues above. All node parameters, code, account connections, prompts and private payloads have been removed. Only the node layout and wiring are included. Do not activate them. No raw conversations or client recordings are included.
