# Specialist AI Work public data

Versioned public data supporting the [AI evaluator work pay and coverage report](https://specialistaiwork.com/ai-evaluator-work-report). Visit the [data hub](https://specialistaiwork.com/data) for current tracker data.

## December 2, 2026 aggregate research snapshot

The latest immutable research release covers reviewed remote AI evaluation, AI training, data annotation, and expert-review opportunities. It contains aggregate coverage, advertised pay, eligibility and source freshness indicators, and first-party findings.

**December erratum.** The [versioned correction](https://github.com/patchmedia/specialist-ai-work-data/blob/d3db9ca16a1dc58dc49afc88ba17d59df8201121/corrections/2026-12-02/2026-12-02.4c687d763c50-erratum.1/README.md) corrects some advertised pay and applicant eligibility classifications. After correction, 687 of 1,082 listings stated firm hourly pay, and Mercor and Micro1 supplied 665 of those 687 listings (96.8%).

- Version: `2026-12-02.4c687d763c50`
- [Browse the pinned GitHub release](https://github.com/patchmedia/specialist-ai-work-data/tree/f73f2039cfad649bf61e2f1bc950b36f1de74e52/releases/2026-12-02/4c687d763c50f58cadd908ce2e09b0f9787519448ce6d61cf886654a31248de8) or [download the aggregate ZIP from the pinned Hugging Face revision](https://huggingface.co/datasets/patchmedia-org/remote-ai-evaluation-training-market-snapshot/resolve/55238a7a75ca56a7ddaa106178c3c73f033b5753/specialist-ai-work-market-snapshot-2026-12-02.zip).
- [Manifest](https://github.com/patchmedia/specialist-ai-work-data/blob/f73f2039cfad649bf61e2f1bc950b36f1de74e52/releases/2026-12-02/4c687d763c50f58cadd908ce2e09b0f9787519448ce6d61cf886654a31248de8/manifest.json), [SHA-256 checksums](https://github.com/patchmedia/specialist-ai-work-data/blob/f73f2039cfad649bf61e2f1bc950b36f1de74e52/releases/2026-12-02/4c687d763c50f58cadd908ce2e09b0f9787519448ce6d61cf886654a31248de8/checksums.txt), and [PatchMedia Aggregate Research Snapshot Terms — Version 1](https://github.com/patchmedia/specialist-ai-work-data/blob/f73f2039cfad649bf61e2f1bc950b36f1de74e52/releases/2026-12-02/4c687d763c50f58cadd908ce2e09b0f9787519448ce6d61cf886654a31248de8/RIGHTS.md)

Cite the December snapshot by its version and pinned archive link. Include the erratum when citing corrected advertised pay or applicant eligibility measures. See [citation guidance](https://specialistaiwork.com/cite-specialist-ai-work).

## August 22, 2026 aggregate research snapshot

- [Browse the August archive](https://github.com/patchmedia/specialist-ai-work-data/tree/0917eecc678ee67e51d39556ce63173cbaf294dc/releases/2026-08-22/dd7c74b586e40d579e6e0f7d531f35a8901a6079450b13ed9522c61c8a1c0722).
- August version DOI: [10.5281/zenodo.22064474](https://doi.org/10.5281/zenodo.22064474)
- Zenodo version-series concept DOI: [10.5281/zenodo.22064473](https://doi.org/10.5281/zenodo.22064473)

## Redacted public mirror

The [`latest/` directory](latest/) is the rolling mirror. It currently points to the August 22, 2026 data and includes the [aggregate JSON](latest/ai-work-summary.json) and [redacted row-level CSV](latest/public-opportunities.csv).

- Generated: 2026-08-22T19:38:39.739Z
- Dataset revision: `20260719190000_jobposting_source_dates`
- Dataset fingerprint: `dd7c74b586e40d579e6e0f7d531f35a8901a6079450b13ed9522c61c8a1c0722`
- Inventory fingerprint: `bb4434f43123a99a3560857de4b6cc37925234a5f2333448f4235a369ea319f6`
- Mirror checksum manifest: [checksums.txt](checksums.txt)
- Methodology: [methodology.md](methodology.md) or [canonical site methodology](https://specialistaiwork.com/methodology)
- Schema: [schema.md](schema.md)
- Rights and reuse boundary: [RIGHTS.md](RIGHTS.md)
- Citation: [CITATION.cff](CITATION.cff) and [citation guidance](https://specialistaiwork.com/cite-specialist-ai-work)

### Load the mirror data

```js
import data from "./latest/ai-work-summary.json" with { type: "json" };
console.log(data.stats.totalPublicReady);
```

The repository contains no held opportunities, private source notes, raw source or referral URLs, credentials, applicant data, or browser/session artifacts. No standalone data license is declared for the complete GitHub mirror; factual data is published for public reference with attribution appreciated. The row-level `latest/public-opportunities.csv` mirror is not approved for Zenodo, Kaggle, or Hugging Face distribution. Aggregate-first releases under `releases/` use the conservative PatchMedia Aggregate Research Snapshot Terms — Version 1 and may be marked `custom_rights_ready` after all content and metadata gates pass.
