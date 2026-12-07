---
layout: page
permalink: /research/
title: research
description: What I work on, what I have found so far, and what I want to study in graduate school.
nav: true
nav_order: 1
---

<p class="research-lead">When an AI system explains its reasoning, how do we know the explanation is true?</p>

Language models now write out their reasoning, and people increasingly use that reasoning to decide whether to trust an answer or approve an action. My research asks whether that trust is earned. I work where natural language processing meets AI reliability: how models reason, how we evaluate that reasoning, and how to monitor it when the stakes are real.

## What I have found so far

<div class="research-findings">
  <a class="research-finding" href="{{ '/projects/scenario-reasoner/' | relative_url }}">
    <span class="research-finding-kicker">IEEE ITSC 2025 · co-first author</span>
    <h3>Benchmark scores can hide a wrong answer key</h3>
    <p>We tested how a language model reasons about real driving scenarios. Reading its reasoning, not only its scores, showed consistent failure modes, and grading the benchmark&rsquo;s own reference answers showed that four of the fifteen were inconsistent with their own scenarios.</p>
    <span class="research-finding-more">Cruzway Scenario Reasoner <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
  </a>
  <a class="research-finding" href="{{ '/projects/cot-watchdog/' | relative_url }}">
    <span class="research-finding-kicker">NVIDIA × ASUS hackathon · team lead</span>
    <h3>Reasoning can be monitored while it happens</h3>
    <p>CoT Watchdog reads an agent&rsquo;s chain of thought step by step, checks it for goal drift, reasoning&ndash;action mismatch, and miscalibrated confidence, and pauses for a person when a check fails. It runs entirely on one device.</p>
    <span class="research-finding-more">CoT Watchdog <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
  </a>
  <a class="research-finding" href="{{ '/projects/game-of-drones/' | relative_url }}">
    <span class="research-finding-kicker">Naval Air Warfare Center · intern</span>
    <h3>A monitor depends on its calibration</h3>
    <p>I built an anomaly detector for radio spectra. One of its weaknesses was a mismatch between the statistics it was trained on and the ones it saw in use, a reminder that a monitor is only as good as the data it was calibrated on.</p>
    <span class="research-finding-more">Game of Drones <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span>
  </a>
</div>

## What I want to study next

<p class="research-theme">Proof over persuasion</p>

A monitor that only reads an agent's reasoning can be persuaded by it. I want to build monitors that check an agent's claims against evidence instead, and to measure how each kind of monitor holds up as agents grow more capable than the systems watching them. Three questions organize that work:

<ol class="research-questions">
  <li><strong>How does oversight degrade?</strong> When an agent is stronger than its monitor, does checking evidence slow the loss of reliability compared with reading the reasoning alone?</li>
  <li><strong>What does it take to verify a claim?</strong> Which tools and sources let a monitor confirm what an agent says, and not only judge how convincing it sounds?</li>
  <li><strong>When should a person decide?</strong> How should a monitor hand an ambiguous case to a human so that the person can act on it?</li>
</ol>

## Why this work

I never want human judgment replaced. I want AI to remain something people can check, and I expect to work on both the technical tools for oversight and the policy that depends on them.

I'm applying to master's programs in computer science for Fall 2027, with a focus on natural language processing and AI reliability, as the next step toward a research career.

## Mentors and collaborators

- **Prof. Jim Whitehead**, UC Santa Cruz: research advisor and senior thesis advisor
- **Dr. Ishaan Paranjape**: co-first author on the ITSC 2025 paper
