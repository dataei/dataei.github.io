---
layout: about
title: about
permalink: /
subtitle: >
  Natural language processing and AI reliability · B.S. Robotics Engineering, <a href="https://www.ucsc.edu/">UC Santa Cruz</a>

# Short status line shown as a pill under the name. Delete it once it no longer applies.
status: "Applying to master's programs for Fall 2027"

# Buttons under the name. Icons are Font Awesome class names.
quick_links:
  - label: Research
    url: /research/
    icon: "fa-solid fa-flask"
  - label: CV
    url: /cv/
    icon: "fa-solid fa-file-lines"
  - label: Google Scholar
    url: https://scholar.google.com/citations?user=Tqvl1j0AAAAJ&hl=en
    icon: "ai ai-google-scholar"
  - label: GitHub
    url: https://github.com/dataei
    icon: "fa-brands fa-github"
  - label: LinkedIn
    url: https://www.linkedin.com/in/denise-ataei/
    icon: "fa-brands fa-linkedin"

# Quote shown under the name. Delete this block to hide it.
epigraph:
  original: "در نومیدی بسی امید است، پایان شب سیه، سپید است."
  original_lang: fa
  text: "In despair, there is much hope; the end of the dark night is a bright day."
  author: "Nizami Ganjavi"

profile:
  align: right
  image: pfp.jpg
  image_circular: false # crops the image to make it circular
  more_info: >
    <p>denise.ataei1010@gmail.com</p>

# Headline numbers under the bio. Add, remove, or reorder freely.
highlights:
  - figure: "ITSC 2025"
    label: "Co-first author at the IEEE International Conference on Intelligent Transportation Systems"
  - figure: "1 of 250"
    label: "UC Santa Cruz College Scholars, selected from nearly 80,000 applicants"
  - figure: "10 → 60+"
    label: "Members on the robotics team I managed at Slugbotics"
  - figure: "40"
    label: "High school students in the radio lesson I taught at a Navy STEM camp"

# Research-focus tiles. Icons are Font Awesome class names (https://fontawesome.com/search?o=r&m=free).
focus_areas:
  - icon: "fa-solid fa-diagram-project"
    title: "Reasoning reliability"
    text: "Finding where language-model reasoning breaks, including errors that aggregate benchmark scores hide."
  - icon: "fa-solid fa-scale-balanced"
    title: "Trustworthy evaluation"
    text: "Auditing benchmarks and their answer keys, so that a score means what we think it means."
  - icon: "fa-solid fa-eye"
    title: "Agent oversight"
    text: "Real-time monitors that check an AI agent's claims against evidence before it acts."

announcements:
  enabled: true # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 6 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: # leave blank to include all the blog posts

selected_papers: true # includes a list of papers marked as "selected={true}"
featured_projects: true # shows projects whose front matter has `featured: true`

# Photo strip near the bottom of the page. Images live in assets/img/.
# Add `wide: true` to a landscape photo so that it takes two columns.
snapshots_title: snapshots
snapshots:
  - image: assets/img/itsc/itsc-presenting-wide.jpg
    alt: "Denise at a podium beside a large screen showing a table of results from the talk"
    caption: "Presenting our paper at IEEE ITSC 2025 in Gold Coast, Australia"
    wide: true
  - image: assets/img/itsc/itsc-banner.jpg
    alt: "Denise standing beside an IEEE Intelligent Transportation Systems Society banner"
    caption: "At ITSC 2025"
  - image: assets/img/photos/navy-stem-camp-lesson.jpg
    alt: "Denise smiling and holding a two-way radio while talking with students at the camp"
    caption: "Teaching at the Navy STEM camp (U.S. Navy photo by Michael Smith)"
  - image: assets/img/slugbotics/slugbotics-team.jpg
    alt: "Eight Slugbotics members at a booth with a robot arm, a small rover, and a drone on the table"
    caption: "With the Slugbotics team at a campus event"
    wide: true
  - image: assets/img/photos/navy-cockpit-denise.jpg
    alt: "Denise seated on the flight deck of a Navy aircraft"
    caption: "On the flight deck during an aircraft tour at Point Mugu"
  - image: assets/img/photos/immix-team.jpg
    alt: "Seven people in Immix caps standing outside an office building"
    caption: "With the Immix Biopharma team"
  - image: assets/img/slugbotics/slugbotics-arm.jpg
    alt: "A red 3D-printed robot arm on a green base, held open to show a servo inside one joint"
    caption: "The Slugbotics arm with a joint cover off"
  - image: assets/img/sdr/sdr-pluto-board.jpg
    alt: "A hand holding an opened software-defined radio board with four antenna connectors"
    caption: "Inside the software-defined radio from my Navy project"
  - image: assets/img/photos/hike-summit.jpg
    alt: "Denise sitting on a rocky summit above a valley at sunset"
    caption: "Golden hour on a summit hike"
  - image: assets/img/photos/hike-scramble.jpg
    alt: "Denise climbing a rock face toward a cave"
    caption: "Scrambling up to a cave"

social: true # includes social icons at the bottom of the page
---

I'm a senior in Robotics Engineering at UC Santa Cruz, working where natural language processing meets AI reliability. My research starts from a simple question: when an AI system explains its reasoning, how do we know the explanation is true? I study how language models reason, where that reasoning breaks down, and how to build monitors that check an AI agent's claims against evidence before it acts.

I'm co-first author of an [IEEE ITSC 2025 paper](/publications/) with Ishaan Paranjape and Prof. Jim Whitehead. We built an LLM system that reasons about real driving scenarios, and along the way found that four of the benchmark's fifteen reference answers were inconsistent with their own scenario data. I presented the work in Gold Coast, Australia, and it is now the basis of my senior thesis. In 2026 I led the three-person team behind [CoT Watchdog](/projects/cot-watchdog/), an on-device monitor that reads an agent's chain of thought in real time and pauses for a human when the reasoning drifts.

I also like building things that have to work outside a notebook. At the Naval Air Warfare Center Weapons Division I built the software-defined-radio layer for [Game of Drones](/projects/game-of-drones/), a hands-on training setup, including machine-learning anomaly detection for radio signals. At Immix Biopharma I was the sole engineer on a logistics platform for CAR-T cell therapy clinical trials. Before that I was a Break Through Tech AI/ML Fellow at Cornell Tech and managed the [Slugbotics autonomous arm team](/projects/slugbotics-arm/) as it grew from under 10 members to more than 60.

I'm a first-generation college student, and I care about bringing more people into engineering. I've run weekly workshops, mentored newer students, and taught a hands-on radio-frequency lesson to 40 high school students at a Navy STEM camp.

I'm applying to master's programs for Fall 2027 to keep doing this work. My [research page](/research/) describes what I have found so far and what I want to study next.
