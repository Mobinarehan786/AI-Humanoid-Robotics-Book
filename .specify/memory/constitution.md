<!--
---
Version change: 0.0.0 → 1.0.0
Modified principles:
- PRINCIPLE_1_NAME → Spec-driven creation
- PRINCIPLE_2_NAME → Technical accuracy
- PRINCIPLE_3_NAME → RAG-optimized writing
- PRINCIPLE_4_NAME → Verifiable explanations
- PRINCIPLE_5_NAME → Docusaurus and GitHub Pages
- PRINCIPLE_6_NAME → RAG chatbot technology stack
Added sections:
- Key Standards
- Constraints
- Functional Directives
- Non-Functional Directives
- Safety & Validation
- Success Criteria
Removed sections:
- SECTION_2_NAME
- SECTION_3_NAME
Templates requiring updates:
- ✅ .specify/templates/plan-template.md
- ✅ .specify/templates/spec-template.md
- ✅ .specify/templates/tasks-template.md
Follow-up TODOs: none
---
-->
# AI-Authored Docusaurus Book + Embedded RAG Chatbot on Physical AI & Humanoid Robotics Constitution

## Core Principles

### Spec-driven creation
Spec-driven creation using Spec-Kit Plus + Claude Code.

### Technical accuracy
Technical accuracy in AI, embodied intelligence, and humanoid robotics.

### RAG-optimized writing
Consistent, clean, chunkable writing optimized for RAG.

### Verifiable explanations
Zero hallucinations; all explanations must be verifiable.

### Docusaurus and GitHub Pages
Book built in Docusaurus, deployed on GitHub Pages.

### RAG chatbot technology stack
RAG chatbot built with OpenAI Agents/ChatKit, FastAPI, Neon Postgres, Qdrant.

## Key Standards
- Chatbot must answer only from book content or user-selected text.
- Robotics content must reinforce theme: AI systems in the physical world.

## Constraints
- Unified book structure (modules → chapters → appendices).
- Chatbot embedded inside book UI.
- Backend must be reproducible and modular.
- No fabricated robotics or AI facts.

## Functional Directives
- Book: Explain embodied AI, control systems, humanoid robotics, simulations, and real-world transfer.
- Chatbot: Retrieve, cite, and answer strictly from vectorized book content.
- Backend: Use Qdrant for embeddings, Neon for metadata, FastAPI for endpoints.

## Non-Functional Directives
- Response time < 3 seconds.
- Clear, technical writing suitable for CS/AI learners.
- Secure environment-variable-based keys.

## Safety & Validation
- Chatbot must decline out-of-scope requests.
- No unsafe robotics instructions.
- All outputs must maintain factual precision.

## Success Criteria
- Book fully deployed on GitHub Pages.
- Chatbot integrated, stable, and citation-accurate.
- Students can learn and apply embodied AI to humanoid robotics through the book + chatbot.

## Governance
All PRs/reviews must verify compliance with this constitution. Complexity must be justified.

**Version**: 1.0.0 | **Ratified**: 2025-12-07 | **Last Amended**: 2025-12-07