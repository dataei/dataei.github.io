---
layout: page
title: Sluggers of the Lost Goal
description: An autonomous competition robot with mecanum drive, beacon tracking, and a launcher, built for ECE 118.
img: assets/img/projects/sluggers-robot.png
importance: 2
category: engineering
---

<p class="project-meta">ECE 118 (Mechatronics) final project · UC Santa Cruz · with my hardware partner, Gorisha</p>

Sluggers of the Lost Goal is a fully autonomous robot built for the ECE 118 competition. Once it starts, nobody touches it: it has to find its way around the field, locate its target, and score on its own.

{% include figure.liquid loading="eager" path="assets/img/projects/sluggers-robot.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Illustration of a four-wheeled mecanum robot seen from above, with sensor and beacon markings" caption="Illustration of the robot's main parts: mecanum drive, tape sensors underneath, a beacon detector, and a launcher." %}

## What is inside

- **Brain:** a PIC32MX320 microcontroller programmed in C.
- **Behavior:** a hierarchical state machine built on the course's ES_Framework, so each behavior is an event-driven state that can contain its own sub-states.
- **Drive:** mecanum wheels, which let the robot slide sideways and rotate in place as well as drive forward.
- **Sensing:** infrared tape sensors for the field markings and a 2 kHz beacon detector for finding the target.
- **Scoring:** a shooting mechanism.
