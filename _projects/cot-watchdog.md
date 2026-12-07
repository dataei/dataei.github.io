---
layout: page
title: CoT Watchdog
description: Real-time chain-of-thought monitoring for autonomous AI agents, running fully on-device.
img: assets/img/projects/cot-watchdog.png
importance: 1
category: research
featured: true
---

<p class="project-meta">Team lead · NVIDIA × ASUS NemoClaw Hackathon, UC Santa Cruz · May 2026 · with Chloe Azores and Teodor Langan</p>

<p class="project-links">
  <a href="https://github.com/dataei/cot-watchdog"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a>
  <a href="https://devpost.com/software/cot-watchdog"><i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Devpost</a>
  <a href="#demo"><i class="fa-solid fa-circle-play" aria-hidden="true"></i> Demo video</a>
</p>

If agents reason in human language, can we monitor that reasoning before we trust the action? CoT Watchdog is a working answer to that question. It reads an autonomous agent's chain of thought as it is produced, looks for three kinds of failure, and stops the agent for a human decision when something looks wrong.

{% include figure.liquid loading="eager" path="assets/img/projects/cot-watchdog.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Diagram: an agent's reasoning steps pass through three monitors before a human checkpoint and an audit log" caption="Every reasoning step passes through three monitors. A flag pauses the agent until a person approves." %}

## Three monitors

<div class="focus-areas">
  <div class="focus-area">
    <span class="focus-area-icon"><i class="fa-solid fa-compass" aria-hidden="true"></i></span>
    <h3 class="focus-area-title">Goal drift</h3>
    <p class="focus-area-text">Embeds each reasoning step and compares it with the original task using cosine similarity. Steps that wander too far are flagged before execution continues.</p>
  </div>
  <div class="focus-area">
    <span class="focus-area-icon"><i class="fa-solid fa-code-compare" aria-hidden="true"></i></span>
    <h3 class="focus-area-title">Reasoning–action mismatch</h3>
    <p class="focus-area-text">Compares what the agent says it is about to do with the tool call it actually makes, which catches silent gaps between the plan and the action.</p>
  </div>
  <div class="focus-area">
    <span class="focus-area-icon"><i class="fa-solid fa-gauge-high" aria-hidden="true"></i></span>
    <h3 class="focus-area-title">Confidence miscalibration</h3>
    <p class="focus-area-text">Tracks hedging language through the reasoning trace and flags answers that sound far more certain than the reasoning behind them.</p>
  </div>
</div>

<h2 id="demo">Demo</h2>

<div class="project-video">
  {% include video.liquid path="https://www.youtube.com/embed/veOT-nq51JQ" title="CoT Watchdog demo video" caption="The demo video from our hackathon submission." %}
</div>

## A human stays in the loop

When any monitor fires, execution pauses, the full reasoning trace is shown, and an operator has to approve before the agent continues. Every trace, alert, and override is written to a SQLite audit trail.

## Why it runs on-device

An agent's reasoning trace is some of the most sensitive data it produces. CoT Watchdog keeps the reasoning, the monitors, the embeddings, and the audit log on one machine: an ASUS Ascent GX10 running NVIDIA Nemotron Nano 3 through OpenClaw. Nothing leaves it.

## Where the idea came from

The project implements the kind of oversight proposed in _Chain of Thought Monitorability: A New and Fragile Opportunity for AI Safety_ ([Korbak et al., 2025](https://arxiv.org/abs/2507.11473)). It also grew out of [my ITSC 2025 paper]({{ '/projects/scenario-reasoner/' | relative_url }}) on how language models reason about driving scenarios, which showed me how much a model's reasoning can reveal that its scores do not.

## What was hard

- **Thresholds.** Finding cosine-similarity cutoffs that catch real drift without burying the operator in false alarms.
- **Intent.** Agents rarely state their next action plainly, so extracting it from free-form reasoning takes work.
- **Latency.** Several monitors and an embedding model have to run on every step while the system stays responsive.
- **Confidence without probabilities.** The model's token probabilities were not available, so uncertainty had to be scored from language alone.

## Status and next steps

We built CoT Watchdog in about ten hours and demonstrated it live to judges from NVIDIA and ASUS. It is a working prototype, and systematic evaluation is the next step: thresholds learned per task, adversarial robustness tests, checks that retrieved evidence supports the reasoning, and monitoring across multiple agents.
