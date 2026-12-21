# OSINT4All research and a "find anything" agent

## 0. Source status (read first)
- **The OSINT4All start.me page (https://start.me/p/L1rEYQ/osint4all) could not be read.** The sandbox cannot resolve `start.me`. Nothing below describes that page's actual contents. Nothing here was invented to fill the gap.
- The only verified fact about it is that a bookmark index describes it as a practical OSINT toolkit for researchers of all levels.
- To fix: allow `start.me` (or `api.start.me`) in the environment network settings, or paste or export the page's links.
- Verified sources used: the 2026 survey on agentic OSINT (arXiv 2607.03233), the CERC 2025 GenAI-for-OSINT paper, and the OpenOSINT project write-ups. Links are at the end.

## 1. Begin with the end (the scoreboard)
**Outcome:** give the agent any question ("who owns this domain?", "where was this photo taken?", "what is known about this company?") and get back a **sourced, confidence-rated, reproducible dossier** in minutes.

Scoreboard:
| Metric | Target |
|---|---|
| Answer accuracy on a 30-question benchmark with known answers | ≥ 80% |
| Claims with a source URL, retrieval timestamp and confidence | 100% |
| Unsupported or hallucinated claims | < 5% |
| Median time to dossier | < 5 min |
| Cost per investigation | < $0.50 |

## 2. What must be true
| Area | Condition |
|---|---|
| Customers | Users want verified findings, not link lists. Trust depends on citations. |
| Economics | Tool calls and tokens per investigation stay under the cost target. Free sources cover most questions. |
| Capabilities | The agent plans, picks tools by capability, cross-checks claims and knows when to stop. |
| Market and legal | Collection is limited to public sources. Private-individual targeting is refused. GDPR and platform terms of service are respected. |
| Infrastructure | Sources actually return data. Datacenter IPs are often blocked, which is why this repo already moved scraping to a "client-side residential node". |

## 3. Structural change: a tool registry instead of hand-built integrations
Directories like OSINT4All are the human version of this idea: hundreds of tools sorted by what they do (people, domains, images, geo, social, leaks, archives and so on).

**The move:** turn that directory into a machine-readable capability registry.
- Each entry has: `capability`, `input_type`, `output_type`, `auth/cost`, `reliability score`, and an `adapter` (API, CLI or MCP).
- The agent searches the registry by capability ("input: username, output: accounts") instead of having tools hard-coded in prompts.
- New tools are added as one registry row, not a code change.
- Usage logs feed back into the reliability scores.

The breakthrough is that the agent's coverage grows with the registry rather than with engineering time.

**Riskiest assumption, tested first:** that the agent can verify its own findings and stop hallucinating. Before building any tools, build the 30-question benchmark and run the bare agent (web search plus fetch only) against it. If it scores below 50%, adding more tools won't help. The fix would be a verification stage instead.

## 4. Architecture
```
Question → Scoper/Guardrail → Planner (ReAct) → Collectors (tools from registry)
        → Evidence ledger (claim, source URL, time, hash, confidence)
        → Verifier (second source or contradiction check) → Reporter (dossier + gaps)
```
- **Model layer:** Claude tool-use loop. The model requests a tool and your code executes it. The model never runs code itself. OpenOSINT uses the same pattern, exposed over MCP.
- **Tools, by type:**
  - Web search and fetch/scrape.
  - Domain: WHOIS, DNS, crt.sh.
  - Archives: Wayback Machine.
  - Code: GitHub.
  - Geo: OSM/Nominatim (already used here).
  - Username and email: Sherlock/Maigret, Holehe.
  - Infrastructure: Shodan/Censys.
  - Images: reverse image search and EXIF.
- **Memory:** an entity graph in Supabase (people, orgs, domains, handles and the links between them).
- **Human in the loop:** the survey's strongest conclusion is the co-pilot model. The agent collects and triages, and the analyst verifies and decides.
- **Guardrails:** public sources only. No credential or breach-data lookups on private individuals. Log every query for audit. Refuse doxxing-pattern requests such as home address plus daily routine.

## 5. Where this repo already is
- `api/osint.js` is an edge function with Nominatim lookup, URL scrape and social-link harvest. It is a single-shot fetcher, not an agent.
- `src/utils/neural_kernel.js` and `src/components/FridayAgent.jsx` provide the agent shell (Gemini-based).
- Missing: a planning loop, evidence ledger, verification, registry and benchmark.
- Hygiene flag: `.env` and `supabase_keys.txt` are tracked in git. I did not open `supabase_keys.txt`. Check whether it holds anything beyond the public anon key, and rotate if it does.

## 6. Build order
1. Benchmark (30 Q/A) plus a bare-agent baseline.
2. Evidence ledger and a report format with citations.
3. Verifier stage (a second source required for high-confidence claims).
4. Registry v0 with 10 tools, then grow it from the OSINT4All list once readable.
5. MCP exposure so other clients can call the agent.

## Sources
- [Agentic and Generative AI for OSINT and Cyber Investigations (arXiv 2607.03233)](https://arxiv.org/abs/2607.03233)
- [GenAI for OSINT, IEEE CERC 2025](https://repository.londonmet.ac.uk/10859/1/IEEE_Conf_CERC_2025_KW__GenAI_for_OSINT-Camera%20Ready.pdf)
- [OpenOSINT on PyPI](https://pypi.org/project/openosint/2.6.0/)
- [Autonomous OSINT agent write-up (DEV)](https://dev.to/sonotommy/i-built-an-ai-agent-that-runs-autonomous-osint-investigations-from-your-terminal-3ibh)
- [Start.me for OSINT](https://start.me/osint?locale=en)
- [awesome-osint](https://GITHUB.COM/jivoi/awesome-osint)
