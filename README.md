# CascadeGuard — Cyber Resilience Dashboard

**Tagline:** Stop One Breach Before It Becomes a Chain Reaction.

CascadeGuard is a front-end prototype for an AI-assisted cyber threat propagation and cyber resilience platform. It demonstrates how a security analyst could view incidents, understand dependencies between assets, estimate a potential blast radius, and review containment recommendations.

## Run it

1. Download and extract `CascadeGuard.zip`.
2. Open the extracted `CascadeGuard` folder.
3. Double-click `index.html`, or open the folder in VS Code and use the Live Server extension.
4. No npm installation or backend setup is required for this front-end demo.

## Included interactions

- Responsive security dashboard and navigation
- Sample risk snapshot and severity distribution
- Illustrative asset dependency / attack propagation map
- Searchable and filterable security event table
- Run threat simulation button that adds a sample alert and updates demo metrics
- Response-center buttons with simulated containment, session revocation, and access review dialogs
- Mobile navigation

## Important: prototype limitations

This is a **UI prototype with simulated data**, not a working security monitoring product. It does not scan networks, inspect packets, detect real attacks, isolate endpoints, revoke real sessions, or use a trained AI/ML model. The map and risk metrics are illustrative.

## Suggested next development stages

1. **Backend API:** Python + FastAPI for event ingestion and incident APIs.
2. **Asset inventory:** Store authorized lab assets and dependencies in MongoDB.
3. **Detection pipeline:** Ingest sample logs or telemetry from an isolated lab.
4. **Attack graph:** Use NetworkX to model asset relationships and possible propagation paths.
5. **Risk engine:** Begin with explainable graph-based scoring; evaluate ML only with a suitable labeled dataset.
6. **Response integrations:** Add approval-gated actions for a controlled lab, with audit logs and rollback.
7. **Testing:** Use intentionally vulnerable local VMs and synthetic event data only.

## Suggested GitHub repository details

- **Repository name:** `cascadeguard-cyber-resilience`
- **Description:** `AI-assisted cyber threat propagation analysis and cyber resilience dashboard prototype.`
- **Topics:** `cybersecurity`, `cyber-resilience`, `threat-detection`, `attack-graph`, `network-security`, `fastapi`, `react` (add only when those technologies are implemented)

## Project positioning

**CascadeGuard: AI-Powered Cyber Threat Propagation Detection & Prevention Platform**

The core research question is: *If one asset is compromised, which connected assets could be affected next, and what should defenders prioritize to limit the blast radius?*
