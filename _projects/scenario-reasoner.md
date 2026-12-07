---
layout: page
title: Cruzway Scenario Reasoner
description: How well do language models reason about real driving scenarios, and what do benchmark scores hide? Published at IEEE ITSC 2025.
img: assets/img/projects/scenario-reasoner.png
importance: 2
category: research
featured: true
---

<p class="project-meta">Undergraduate Researcher, co-first author · Augmented Design Lab, UC Santa Cruz · February to June 2025 · with Ishaan Paranjape and Prof. Jim Whitehead</p>

<p class="project-links">
  <a href="https://ieeexplore.ieee.org/document/11423810"><i class="ai ai-ieee" aria-hidden="true"></i> Paper on IEEE Xplore</a>
  <a href="{{ '/assets/pdf/ataei-itsc2025-slides.pdf' | relative_url }}"><i class="fa-solid fa-person-chalkboard" aria-hidden="true"></i> Talk slides</a>
  <a href="#talk"><i class="fa-solid fa-circle-play" aria-hidden="true"></i> Talk and Q&amp;A</a>
  <a href="https://github.com/AugmentedDesignLab/CarPlanningProblemGen"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a>
</p>

Before an autonomous vehicle can be trusted, it has to be tested against an enormous range of traffic situations, and language models are a promising way to generate and reason about those situations. This project asked how good that reasoning actually is. The result was my first publication, which I presented at IEEE ITSC 2025 in Gold Coast, Australia.

<div class="photo-duo">
  <div>
    {% include figure.liquid loading="eager" path="assets/img/itsc/itsc-presenting.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 768px) 620px, 95vw" alt="Denise at a podium beside a large screen showing a table of results from the talk" caption="Presenting the paper at IEEE ITSC 2025." %}
  </div>
  <div>
    {% include figure.liquid loading="eager" path="assets/img/itsc/itsc-banner.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 768px) 280px, 95vw" alt="Denise standing beside an IEEE Intelligent Transportation Systems Society banner" caption="Gold Coast, November 2025." %}
  </div>
</div>

## What we built

Cruzway Scenario Reasoner is a set of prompting methods for answering questions about vehicle interactions:

- **Chain-of-thought prompting** with few-shot examples, plus long and short negative prompts that tell the model what to avoid.
- **Model-based planning.** The model writes a PDDL domain and problem for the scenario, a syntax checker validates them, and a symbolic planner solves the problem.
- **LLM-as-a-judge evaluation.** One judge grades each answer against the reference answer, and another checks how well the generated PDDL covers the scenario.

Ishaan Paranjape led the planning half. I built the chain-of-thought half: zero- to six-shot prompting for GPT-4o-mini, scoring by the lower quartile of the judge's grades instead of the mean, and negative prompts distilled from all 283 judge explanations, which I read by hand. I also proposed the audit of the benchmark's own reference answers, which Ishaan and I built together.

<div class="paper-figures">
  <div class="paper-figure">
    {% include figure.liquid path="assets/img/projects/scenario-reasoner-fig1.png" class="img-fluid" zoomable=true sizes="(min-width: 768px) 360px, 95vw" alt="Flow diagram from the paper: a chain-of-thought prompt goes to GPT-4o-mini, a DeepSeek-V3 judge grades the answer against the ground truth, and the judge's feedback returns as a negative prompt" %}
  </div>
  <div class="paper-figure">
    {% include figure.liquid path="assets/img/projects/scenario-reasoner-fig2.png" class="img-fluid" zoomable=true sizes="(min-width: 768px) 510px, 95vw" alt="Flow diagram from the paper: dataset preprocessing feeds PDDL action, domain, and problem generation, followed by a VAL syntax check, a planner, and an LLM judge that scores consistency and coverage" %}
  </div>
</div>
<p class="paper-figures-caption">Figures 1 and 2 of the paper. Left: the chain-of-thought route, where the judge&rsquo;s feedback comes back as a negative prompt. Right: the planning route, which generates PDDL, checks its syntax, and hands it to a planner. &copy; 2025 IEEE.</p>

## How we tested it

- **Data:** the Waymo Open Motion Dataset – Reasoning (WOMD-Reasoning), which pairs real driving scenarios with questions and reference answers.
- **Scenarios:** 15, sampled across small, medium, and large scenario files.
- **Models:** GPT-4o-mini as the model under test, GPT-4.1 for PDDL generation and prompt refinement, and DeepSeek-V3 as the correctness judge.
- **Scale:** 60 experiments across zero-, two-, four-, and six-shot prompting, and 283 paragraphs of judge explanations read and categorized.

## What we found

- The model's mistakes were consistent in kind: overcomplicating the analysis, making assumptions the scenario did not support, and misreading how vehicles were moving.
- Negative prompts written from the judge's explanations doubled the lower-quartile score on the most complex scenarios, from 3.0 to 6.0 out of 10. On some medium-complexity scenarios the same prompts lowered scores, so they are not a free improvement.
- **The reference answers were not always right.** When we graded the dataset's own reference answers, four of the fifteen scored below 5 out of 10 for consistency with their own scenario, and we confirmed each one by hand. One said that a stationary vehicle in another lane would follow ours. A very low judge score can be a sign that the answer key is wrong, not the model.

That last finding changed how I think about evaluation. An aggregate score treats the answer key as settled, and reading individual reasoning traces is what showed it was not. It is the idea behind my later work on [CoT Watchdog]({{ '/projects/cot-watchdog/' | relative_url }}) and my senior thesis.

<h2 id="talk">At ITSC 2025</h2>

I presented the paper in Gold Coast in November 2025 and took questions afterwards. The recording picks up near the end of the talk, at the limits of the method, and runs through the Q&A. The audience asked why we paired GPT-4o-mini with a DeepSeek judge, what the n-shot settings meant in practice, and how we chose the in-context examples and the 15 scenarios.

<div class="project-video">
  {% include video.liquid path="assets/video/itsc-talk-qa.mp4" class="img-fluid rounded z-depth-1" controls=true poster="/assets/video/itsc-talk-qa-poster.jpg" title="The end of the ITSC 2025 talk and the questions that followed" caption="The last two minutes of the talk and the questions that followed (7 min 29 s), recorded from the audience." %}
</div>

<div class="photo-grid photo-grid-trio">
  <div>
    {% include figure.liquid path="assets/img/itsc/itsc-awards-dinner.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 768px) 290px, 45vw" alt="A dark ballroom full of round tables under rings of red light, with screens at the far end" caption="The IEEE ITS Society awards dinner." %}
  </div>
  <div>
    {% include figure.liquid path="assets/img/itsc/gold-coast-beach.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 768px) 290px, 45vw" alt="A wide beach under a clear blue sky with a row of high-rise towers along it" caption="On the beach in Australia." %}
  </div>
  <div>
    {% include figure.liquid path="assets/img/itsc/gold-coast-marina.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 768px) 290px, 45vw" alt="Two sailboats on calm water in front of a city skyline under heavy cloud" caption="Sailboats off the Australian coast." %}
  </div>
</div>

## Paper

<p class="project-reference">D. Ataei†, I. Paranjape†, and J. Whitehead. <em>Enhancing Autonomous Vehicle Test Scenario Reasoning in Language Models.</em> 2025 IEEE 28th International Conference on Intelligent Transportation Systems (ITSC), Gold Coast, Australia, November 2025, pp. 3827–3834. doi:&nbsp;<a href="https://doi.org/10.1109/ITSC60802.2025.11423810">10.1109/ITSC60802.2025.11423810</a>. <span class="project-reference-note">† Equal contribution.</span> <a href="https://ieeexplore.ieee.org/document/11423810">Read it on IEEE Xplore</a> · <a href="{{ '/assets/pdf/ataei-itsc2025-slides.pdf' | relative_url }}">Slides from the talk (PDF)</a>.</p>
