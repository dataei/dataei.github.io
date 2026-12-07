---
layout: page
title: Slugbotics Autonomous Arm
description: Managing the student team behind a camera-guided robot arm as it grew from under 10 members to more than 60.
img: assets/img/slugbotics/slugbotics-team.jpg
importance: 1
category: leadership
---

<p class="project-meta">Project Manager, Autonomous Arm Team · Slugbotics, UC Santa Cruz · 2024 to 2025</p>

<p class="project-links">
  <a href="https://github.com/dataei/ARM-denise-fork"><i class="fa-brands fa-github" aria-hidden="true"></i> Team code (my fork)</a>
</p>

Slugbotics is UC Santa Cruz's student robotics organization, and it runs several project teams. I managed the autonomous arm team, which builds a 3D-printed robot arm that uses a camera to find and follow objects. As project manager I ran the team's workshops, mentored newer students, and helped the team grow from under 10 members to more than 60.

{% include figure.liquid loading="eager" path="assets/img/slugbotics/slugbotics-team.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Eight Slugbotics members at a booth, behind a table holding a robot arm, a small rover, and a drone, with a Slugbotics banner in front" caption="With the Slugbotics team at a campus event. The arm is at the left end of the table." %}

## What I did

<div class="focus-areas">
  <div class="focus-area">
    <span class="focus-area-icon"><i class="fa-solid fa-people-group" aria-hidden="true"></i></span>
    <h3 class="focus-area-title">Under 10 to 60+ members</h3>
    <p class="focus-area-text">How much the arm team grew while I managed it.</p>
  </div>
  <div class="focus-area">
    <span class="focus-area-icon"><i class="fa-solid fa-screwdriver-wrench" aria-hidden="true"></i></span>
    <h3 class="focus-area-title">Two workshops a week</h3>
    <p class="focus-area-text">CAD, Git, soldering, computer vision, and lab safety and machine certification.</p>
  </div>
  <div class="focus-area">
    <span class="focus-area-icon"><i class="fa-solid fa-people-arrows" aria-hidden="true"></i></span>
    <h3 class="focus-area-title">About 15 students mentored</h3>
    <p class="focus-area-text">Informal mentoring for women and first-generation students who were new to engineering.</p>
  </div>
</div>

More about the workshops and mentoring is on the [teaching page]({{ '/teaching/' | relative_url }}).

## The arm

<div class="row align-items-center">
  <div class="col-md-5 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/slugbotics/slugbotics-arm.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 930px) 360px, 95vw" alt="A red 3D-printed robot arm on a green base, held open to show a servo inside one joint, with a camera mounted at its end" caption="The arm with one joint cover removed, showing the servo inside. The base reads &ldquo;Spud the Arm&rdquo;." %}
  </div>
  <div class="col-md-7 mt-3 mt-md-0">
    <p>The arm is 3D printed, with motors inside its joints and a Raspberry Pi camera mounted at its end. The team&rsquo;s software is written in Python and split into layers:</p>
    <ul>
      <li><strong>Hardware layer.</strong> The same control code can drive the physical arm or a simulated one in CoppeliaSim.</li>
      <li><strong>Vision.</strong> An OpenCV module picks out objects by color in the camera image.</li>
      <li><strong>Control.</strong> A controller turns what the camera sees into joint movements, such as following the largest object in view.</li>
      <li><strong>Remote view.</strong> A small built-in web server streams the arm camera&rsquo;s view.</li>
    </ul>
    <p>The software is the work of the whole team. The code link at the top of this page is my fork of the team&rsquo;s repository.</p>
  </div>
</div>
