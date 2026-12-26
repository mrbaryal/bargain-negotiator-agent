# Bargain Negotiator Agent 🤝
**GDG Peshawar BuildSprint 2026 — Category 1: AI Agents for Smarter Customer Experiences**

An AI agent that finds a product, compares sellers, checks reviews, **negotiates the price down** with the seller, adapts when the budget or stock changes mid-task, and asks for user approval before ordering.

## Tools used (honest note)
- Frontend: plain HTML, CSS and JavaScript (no framework)
- Data: mock Pakistani catalogue + mock reviews in `script.js` (fictional sellers/cities, PKR prices)
- Negotiation: rule-based simulation in JavaScript — no live LLM/API call in this version
- Deployment target: Google Cloud Run using the included `Dockerfile`
- This version was **not** built inside Google AI Studio / Antigravity. If the final submission requires those tools, the project should be opened/rebuilt there and this README updated to reflect exactly what was used — do not claim otherwise.

## How the agent works
1. **Plan** — shows its multi-step plan live on screen
2. **Tool 1: Mock catalogue** — sellers, prices, stock, delivery times
3. **Tool 2: Mock reviews** — ratings, review counts, notes
4. **Compare & decide** — scores offers by user priority (price / rating / delivery) and budget
5. **Negotiate** — simulated 3-round bargain chat with the seller (ask → counter → deal)
6. **Adapt** — budget cut or out-of-stock mid-task triggers re-planning without restarting
7. **Approval** — order only placed after explicit user approval (simulation)

## Test scenario (judges)
1. Select *Wireless headphones*, budget PKR 8,000, priority *Lowest price* → **Start Agent**
   - Agent searches catalogue + reviews, negotiates, shows savings.
2. Click **"Budget cut to PKR 5,500"** → agent re-plans, picks a cheaper option, negotiates within new budget.
3. Click **"Best seller goes out of stock"** → agent switches to another seller automatically.
4. Click **Review & Approve Order** → approval modal; Approve places a mock order, Reject sends agent back to negotiating.
- Known limitation: mock data only; negotiation is rule-based simulation (no live LLM call), prices are fictional.

## Run locally
Open `index.html`, or: `python3 -m http.server 8080`

## Deploy on Google Cloud Run
```bash
gcloud run deploy bargain-negotiator --source . --region asia-south1 --allow-unauthenticated --min-instances 0 --max-instances 2
```
Claim Cloud Credits first (personal @gmail.com, Incognito), verify billing shows the credit account, record demo while live, claim a fresh credit link before expiry (29 Dec 10pm link for judges).

## Submission checklist
- Live Cloud Run URL: https://bargain-negotiator-26271417290.asia-south1.run.app
- [ ] Public GitHub repo with this README
- [ ] 2–3 min demo video at the Cloud URL
- [ ] Screenshots ZIP <10MB named `BuildSprint_YourName_Category1`
- [ ] Deadline: 29 Dec 2026, 11:59 PM PKT

Mock Pakistani data only (PKR, fictional local sellers/cities). No real customer data, no API keys in code.
