# December 2, 2026 snapshot erratum 1

This erratum corrects advertised-pay and eligibility classifications in the December 2 edition of *Specialist AI Work — Remote AI Evaluation & Training Market Snapshot*, version `2026-12-02.4c687d763c50`. It uses the same 1,082 reviewed listings. Use these corrected values when citing that edition’s firm-hourly disclosure, provider concentration, profession breakdowns, or Babel Audio classifications. [Original immutable edition](https://github.com/patchmedia/specialist-ai-work-data/tree/f73f2039cfad649bf61e2f1bc950b36f1de74e52/releases/2026-12-02/4c687d763c50f58cadd908ce2e09b0f9787519448ce6d61cf886654a31248de8)

## Firm labor-hour compensation

The original parser treated 22 REX / RemoExperts listings with residence-adjusted compensation as firm hourly observations. All 22 now count as variable or qualified pay. Each had the residence qualification in its archived pay text. REX’s separately advertised ceiling retains its classification.

| Measure | Original | Corrected |
| --- | ---: | ---: |
| Listings with firm labor-hour pay | 709 of 1,082 (66%) | 687 of 1,082 (63%) |
| Overall median labor-hour pay | $75 | $75 |
| Overall interquartile range | $50–$100 | $50–$100 |
| Overall minimum–maximum | $2–$380 | $2–$380 |
| REX listings with firm labor-hour pay | 30 of 39 (77%) | 8 of 39 (21%) |
| REX median among firm labor-hour observations | $92.50 | Suppressed at n=8 |
| Mercor and Micro1 share of qualifying listings | 665 of 709 (93.8%) | 665 of 687 (96.8%) |
| Firm labor-hour disclosure across the other four providers | 44 of 380 (11.6%) | 22 of 380 (5.8%) |

Mercor and Micro1 supplied 702 of the 1,082 reviewed listings (64.9%) and 665 of their own 702 listings qualified (94.7%). The original 10-observation minimum applies to pay distributions. The corrected REX sample is below it.

| Profession | Firm disclosure, original | Firm disclosure, corrected | Median, original | Median, corrected | Interquartile range, original | Interquartile range, corrected |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Software engineering | 74 of 130 (57%) | 67 of 130 (52%) | $77.50 | $75 | $65–$90 | $65–$90 |
| Medical | 55 of 66 (83%) | 54 of 66 (82%) | $102.50 | $105 | $60–$150 | $61.25–$150 |
| General professional | 278 of 336 (83%) | 264 of 336 (79%) | $72.50 | $70 | $46.625–$92.50 | $45.375–$90 |

The remaining eight profession disclosure counts and pay distributions match the original edition. In language and bilingual work, 51 of 208 listings still qualify (25%). The comparison with all reviewed listings should use the corrected overall rate of 63%.

## Babel Audio production-unit compensation

The 53 Babel Audio listings measured compensation by production output. The corrected distribution contains 32 rates per recorded hour, 20 ceilings per audio hour and one rate per audio hour. Their original labels were 20 advertised ceilings, 15 fixed or project amounts and 18 unparseable amounts. They contribute zero observations to both the firm labor-hour sample and the separate series of 266 advertised labor-hour ceilings.

| Dataset pay classification | Original | Corrected |
| --- | ---: | ---: |
| Firm hourly | 709 | 687 |
| Variable or qualified | 7 | 29 |
| Advertised ceiling | 287 | 267 |
| Fixed or project | 22 | 7 |
| Unparseable | 52 | 34 |
| Babel Audio production unit | — | 53 |

The corrected table moves all 53 verified Babel Audio listings to a dedicated production-unit category. The legacy “Advertised ceiling” classification and the separately calculated labor-hour ceiling series use different rules. The correction tables include all categories and their denominators.

The English voice-acting listing accepted applicants in the United States and Canada. Its $75 per recorded hour rate applied to current U.S. residents. The posting did not establish the Canadian rate.

## Babel Audio applicant country eligibility

| Babel Audio eligibility scope | Original derived labels | Corrected source-based scope |
| --- | ---: | ---: |
| Country-limited | 19 | 12 |
| Region-limited | 7 | 0 |
| Worldwide | 27 | 0 |
| Country eligibility unspecified | 0 | 41 |
| Total | 53 | 53 |

Three listings explicitly named one eligible applicant country and nine named multiple countries. Across the 53 exact source matches, 46 derived scope labels changed. The source showed no affirmative worldwide eligibility for the 27 listings previously labeled worldwide. Country eligibility remains unspecified where the source provided no applicant-country allowlist. A required language or recording variant does not establish where an applicant may reside. The contemporaneous normalized captures preserved country allowlists and lacked a complete structured recording-locale field for a historical locale count.

The original location measures were text indicators. The replay reproduced 1,082 listings with some location text, 1,080 remote indicators, and 166 U.S. or work-authorization text signals. Those measures do not establish verified worldwide or country-specific eligibility across the full inventory. The corrected scope table covers the 53 exact Babel Audio listings.

## Method and provenance

The replay joined the archived 1,082 listing identities from a production registry with the original edition’s inventory fingerprint. The original snapshot’s recorded revision was December 2 at 13:21:27.452 UTC. An existing December 3 backup from 00:00:24 UTC supplied 1,001 unchanged-through-cutoff listings, including all 39 REX rows. An existing December 2 backup from 00:00:20 UTC supplied 28 additional exact Micro1 and Terac identities. The replay excluded backup rows dated after the snapshot cutoff. Both backup projections were read privately and constrained to the archived cohort.

Three complete, hash-verified Babel Audio source observations from December 2 at 07:15:30.684, 13:15:53.163 and 19:15:27.531 UTC matched all 53 archived listing identities. The provider fields agreed across the three observations after excluding collection timestamps. The middle and last checks bracketed the recorded revision.

Using the original parser and all 1,082 reconstructed inputs, the replay recovered the original counts and aggregate pay classifications, the overall, platform and profession pay ranges and quartiles, and the published location text indicators. It then treated rates explicitly adjusted by residence as variable, retained ceilings, and kept each recorded-hour or audio-hour rate in its original unit. Firm labor-hour ranges contribute one midpoint per listing. Quartiles use linear interpolation. The original manifest’s 20 payload file hashes were verified.

The correction identifier is `2026-12-02.4c687d763c50-erratum.1`. The separately checksummed correction package contains aggregate figures and methodology. The original archive and its checksums remain the identification of the original edition, and this erratum uses the original edition’s rights terms. [Original rights and reuse terms](https://github.com/patchmedia/specialist-ai-work-data/blob/f73f2039cfad649bf61e2f1bc950b36f1de74e52/releases/2026-12-02/4c687d763c50f58cadd908ce2e09b0f9787519448ce6d61cf886654a31248de8/RIGHTS.md)
