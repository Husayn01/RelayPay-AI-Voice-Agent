# RelayPay AI Voice Agent - Project CLAUDE.md

## Project Overview

VAPI-powered phone call automation workflow in n8n that integrates with a React + Tailwind frontend.
RelayPay is a B2B fintech platform for cross-border payments and invoicing (Africa, Europe, North America).

**n8n Instance**: https://cohort2pod3.app.n8n.cloud
**Active Workflow**: `y1VcWtN5IfNNX1SC` - "Hussaini Ahmed - Week 6 - Voice-Based Customer Support Agent"

---

## Tech Stack

- **Workflow Engine**: n8n (cloud-hosted)
- **Voice AI**: VAPI (phone call automation)
- **LLM**: OpenAI GPT-5-mini + Anthropic Claude Sonnet 4.5 (fallback)
- **Vector Store**: Pinecone (`hussaini-relaypay-support-rag`)
- **Embeddings**: OpenAI (default model)
- **Database**: Airtable (Escalations table)
- **Knowledge Source**: Google Drive folder -> Pinecone RAG pipeline
- **Frontend**: React + Tailwind CSS

---

## Brand Guidelines (from RelayPay Visual Brand Asset)

- **Tone**: Professional, calm, minimal, trustworthy
- **Primary Color**: Deep Blue
- **Secondary Color**: Teal Blue
- **Background**: Off-White / Light Grey
- **Typography**: Inter or system UI font stack (sans-serif)
- **Logo**: Top-left or centered; no animation
- **Avoid**: Bright/neon colors, gradients, emojis, chat-bubble designs, experimental layouts

---

## Automation & Coding Rules

### Workflow Change Policy
- **Minimal changes only** to existing workflow - do not rebuild from scratch
- Native n8n nodes preferred over HTTP Request where possible
- Report ALL findings first, wait for user approval before any changes
- Every change must be transparent: show diffs, explain reasoning

### Production Best Practices
- `Continue On Fail` + error paths for resilience
- No hardcoded API keys in nodes (use n8n credential manager)
- Validate all inputs at system boundaries (webhook payloads)
- Design for failure: handle empty inputs, timeouts, API errors
- Idempotent operations where possible
- Session isolation (no shared state between callers)

### Error Handling Strategy
- Every external API call should have error handling
- Errors must be visible and logged (not silently swallowed)
- Graceful degradation: if KB lookup fails, still give a reasonable response
- Escalation failures should not crash the main conversation flow

---

## Workflow Architecture (Current)

### Two Flows in One Workflow:

**Flow 1: Knowledge Base Ingestion** (Google Drive -> Pinecone)
- Google Drive Trigger -> Search -> Prepare Key -> Delete Old Vectors -> Download -> Loop -> Pinecone Insert
- Uses: Recursive Character Text Splitter (100 overlap), Default Data Loader (binary), OpenAI Embeddings

**Flow 2: Voice Agent** (VAPI Webhook -> AI -> Response)
- Webhook (POST) -> Extract User Message -> AI Agent -> Prepare Final Response -> Respond to Webhook
- AI Agent sub-nodes: OpenAI GPT-5-mini (primary), Anthropic Claude (fallback), Simple Memory, Pinecone KB Tool, Airtable Escalation Tool

### Key Credentials Used:
- OpenAI API (embeddings + chat)
- Anthropic API (fallback LLM)
- Pinecone API (vector store)
- Google Drive OAuth2 (KB ingestion)
- Airtable Personal Access Token (escalations)

---

## n8n MCP & Skills Reference

### n8n-mcp Server
- Configured in `~/.claude/settings.json`
- Provides: node documentation lookup, validation tools
- n8n REST API at `https://cohort2pod3.app.n8n.cloud/api/v1/`

### Available n8n Skills (7 total)
1. **n8n-mcp-tools-expert** - Tool selection, nodeType formats, validation profiles
2. **n8n-validation-expert** - Error interpretation, auto-sanitization, false positives
3. **n8n-workflow-patterns** - Proven architectural patterns from real workflows
4. **n8n-node-configuration** - Property dependencies, operation-specific requirements
5. **n8n-expression-syntax** - {{}} patterns, $json/$node/$now variables
6. **n8n-code-javascript** - Data access patterns, production code approaches
7. **n8n-code-python** - Python limitations and workarounds

---

## Decision Logic (from KB)

1. **Answer directly** - General question, answer in documentation
2. **Ask clarifying question** - Vague or ambiguous query
3. **Escalate to human** - Account-specific, compliance, disputes, frustration, urgency
4. **Decline gracefully** - Insufficient context, not in documentation

## Escalation Criteria (from KB)

Escalate when user asks about:
- Specific account, transaction, or balance
- Account restriction or suspension
- Dispute, refund, or cancellation
- Compliance or identity verification
- Expresses frustration or urgency
- Information not covered in documentation

Before escalating: collect Name, Email, Preferred Appointment Time.

## Airtable Escalation Schema
- Escalation ID (auto)
- Timestamp (auto)
- User Name, User Email
- Category (compliance / account / dispute / other)
- Escalation Reason (AI summary)
- Call Booked (boolean)
- Appointment Time
- Status (Open / In Progress / Closed)
