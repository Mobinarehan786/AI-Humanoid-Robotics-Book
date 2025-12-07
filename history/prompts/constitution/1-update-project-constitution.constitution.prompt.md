---
id: 1
title: Update Project Constitution
stage: constitution
date: 2025-12-07
surface: agent
model: gemini-1.5-pro
feature: none
branch: main
user: unspecified
command: /sp.constitution
labels: [constitution, setup]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
- .specify/memory/constitution.md
- .specify/templates/plan-template.md
tests:
- none
---

## Prompt

/sp.constitution Project: AI-Authored Docusaurus Book + Embedded RAG Chatbot on Physical AI & Humanoid Robotics

Core Principles

Spec-driven creation using Spec-Kit Plus + Claude Code.

Technical accuracy in AI, embodied intelligence, and humanoid robotics.

Consistent, clean, chunkable writing optimized for RAG.

Zero hallucinations; all explanations must be verifiable.

Key Standards

Book built in Docusaurus, deployed on GitHub Pages.

RAG chatbot built with OpenAI Agents/ChatKit, FastAPI, Neon Postgres, Qdrant.

Chatbot must answer only from book content or user-selected text.

Robotics content must reinforce theme: AI systems in the physical world.

Constraints

Unified book structure (modules → chapters → appendices).

Chatbot embedded inside book UI.

Backend must be reproducible and modular.

No fabricated robotics or AI facts.

Functional Directives

Book: Explain embodied AI, control systems, humanoid robotics, simulations, and real-world transfer.

Chatbot: Retrieve, cite, and answer strictly from vectorized book content.

Backend: Use Qdrant for embeddings, Neon for metadata, FastAPI for endpoints.

Non-Functional Directives

Response time < 3 seconds.

Clear, technical writing suitable for CS/AI learners.

Secure environment-variable-based keys.

Safety & Validation

Chatbot must decline out-of-scope requests.

No unsafe robotics instructions.

All outputs must maintain factual precision.

Success Criteria

Book fully deployed on GitHub Pages.

Chatbot integrated, stable, and citation-accurate.

Students can learn and apply embodied AI to humanoid robotics through the book + chatbot.

## Response snapshot

Updated the project constitution and verified dependent templates.

## Outcome

- ✅ Impact: High - Established the foundational principles and standards for the project.
- 🧪 Tests: n/a
- 📁 Files: 2 modified
- 🔁 Next prompts: none
- 🧠 Reflection: The process of updating the constitution and then checking dependent files is a good way to ensure consistency. The agent-native PHR creation flow worked as a fallback.

## Evaluation notes (flywheel)

- Failure modes observed: The `create-phr.sh` script was not found, requiring a fallback to the agent-native implementation.
- Graders run and results (PASS/FAIL): PASS
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): n/a
