---
layout: page
title: Game of Drones
description: The software-defined-radio layer I built for a Navy drone-training setup, with machine-learning anomaly detection. Naval Air Warfare Center, summer 2025.
img: assets/img/sdr/sdr-bench.jpg
importance: 1
category: engineering
featured: true
---

<p class="project-meta">Software Engineer Intern · Naval Air Warfare Center Weapons Division (NAWCWD), Point Mugu · Summer 2025</p>

Game of Drones is a hands-on training setup at NAWCWD built around a drone cage, a controllable turret, and sensors. My internship project added a software-defined radio (SDR) layer to it, with two aims: make radio-frequency (RF) concepts easy to see and touch, and automatically flag unusual activity in the spectrum. I presented the finished project to NAWCWD's chief engineers at the end of the summer.

<div class="project-hero">
{% include figure.liquid loading="eager" path="assets/img/sdr/sdr-bench.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Laptop showing transmitted and received signal spectra, next to two handheld radios and an ADALM-Pluto software-defined radio" caption="The bench setup: my GUI plotting the transmitted and received spectra, two handheld radios, and the ADALM-Pluto SDR." %}
</div>

## What I built

- **A GUI for electronic warfare demos.** It plots the transmitted and received spectra together, so the effect of jamming is visible as it happens.
- **Jamming demonstrations** against two-way radios, the turret, and sensors, all inside a controlled test setup.
- **An RF anomaly detector** that learns what the normal spectrum looks like and raises an alert in the GUI when it changes.

<div class="photo-pair">
  <div>
    {% include figure.liquid path="assets/img/sdr/sdr-pluto-board.jpg" class="img-fluid rounded z-depth-1 crop-top" zoomable=true alt="An opened ADALM-Pluto board with four antenna connectors wired to it" caption="The ADALM-Pluto, opened up and fitted with u.FL-to-SMA connectors so both receive and both transmit channels can be used." %}
  </div>
  <div>
    {% include figure.liquid path="assets/img/sdr/sdr-radios.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Two handheld two-way radios on a desk" caption="The two-way radios used as the communication link in the demos." %}
  </div>
</div>

## Hardware and software

- ADALM-Pluto SDR (Rev C), with its AD9363 transceiver reconfigured to run in AD9361 mode and four antennas attached for two receive and two transmit channels
- Retevis two-way radios, the Game of Drones turret, and a Siglent spectrum analyzer for verification
- GNU Radio through Radioconda on Windows, with Python for the GUI and data pipeline
- PyTorch for training and ONNX for running the model live

## How the anomaly detector works

<ol class="pipeline">
  <li>
    <span class="pipeline-step">Collect</span>
    <span class="pipeline-text">In training mode, the tool records about five minutes of FFT spectra from the SDR into one large binary file.</span>
  </li>
  <li>
    <span class="pipeline-step">Preprocess</span>
    <span class="pipeline-text">A second script computes the mean and variance of every frequency bin, converts each spectrum to z-scores, then balances and standardizes the data.</span>
  </li>
  <li>
    <span class="pipeline-step">Train and export</span>
    <span class="pipeline-text">A PyTorch autoencoder learns to reconstruct normal spectra. I set a reconstruction-error threshold and export the model to ONNX.</span>
  </li>
  <li>
    <span class="pipeline-step">Deploy</span>
    <span class="pipeline-text">The GUI runs the ONNX model on live spectra with the saved per-bin statistics and raises an alert when the error crosses the threshold.</span>
  </li>
</ol>

## Demos

<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include video.liquid path="assets/video/sdr-bench-demo.mp4" class="img-fluid rounded z-depth-1" controls=true poster="/assets/video/sdr-bench-demo-poster.jpg" caption="Running the bench: turret, control console, GUI, and SDR." %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include video.liquid path="assets/video/sdr-console-turret.mp4" class="img-fluid rounded z-depth-1" controls=true poster="/assets/video/sdr-console-turret-poster.jpg" caption="The control console and turret, with the spectra on the laptop." %}
  </div>
</div>
<div class="row">
  <div class="col-sm mt-3 mt-md-0">
    {% include video.liquid path="assets/video/sdr-radio-test-1.mp4" class="img-fluid rounded z-depth-1" controls=true poster="/assets/video/sdr-radio-test-1-poster.jpg" caption="Two-way radio test, part one." %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include video.liquid path="assets/video/sdr-radio-test-2.mp4" class="img-fluid rounded z-depth-1" controls=true poster="/assets/video/sdr-radio-test-2-poster.jpg" caption="Two-way radio test, part two." %}
  </div>
</div>

## What I would do next

- **Widen the view.** The detector only sees anomalies inside the band it is capturing, so broader coverage needs a second SDR.
- **Retrain toward a reconstruction loss between 0.001 and 0.01.** The first model was held back by mismatched statistics between training and deployment, an autoencoder that was small relative to the FFT size, and a noisy dataset.
- **Compress the captures.** Five minutes of raw data came to about 3 GB, which makes a compression library such as IQzip worth adding.
- **Listen before acting.** Adding demodulation would let the system confirm what a signal is first.

## What made it hard

Documentation for newer SDR tooling was thin, GNU Radio needed Radioconda to run on Windows at all, parts took a long time to arrive, and results changed from run to run until I varied the experiments enough to trust them.

<p class="project-note">Jamming radio signals is illegal outside authorized test environments. All of this work was done at a Navy facility under controlled conditions.</p>

## Teaching with it

<div class="project-aside">
  <div class="project-aside-text">
    <p>In July 2025 I turned the project into a hands-on lesson for 40 high school students at the SAME/Navy STEM Engineering and Construction Camp, where it became part of the camp&rsquo;s drone disaster-response scenario. The point was for students to see how signal interference can throw off coordination in the middle of a mission.</p>
    <p>The U.S. Navy <a href="https://www.dvidshub.net/news/544182/same-navy-stem-camp-brings-future-engineers-nawcwd">wrote about the camp</a>, and the story is also on <a href="https://www.linkedin.com/pulse/same-navy-stem-camp-brings-future-engineers-nawcwd-nawcwd-qkh4e/">NAWCWD&rsquo;s LinkedIn</a>. More on the <a href="{{ '/teaching/' | relative_url }}">teaching page</a>.</p>
  </div>
  <div class="project-aside-photo">
    {% include figure.liquid path="assets/img/photos/navy-stem-camp-lesson.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 768px) 380px, 95vw" alt="Denise smiling and holding a two-way radio while talking with students at the camp" caption='Explaining radio jamming to campers. <a href="https://www.dvidshub.net/image/9226274/same-navy-stem-camp-brings-future-engineers-nawcwd">U.S. Navy photo</a> by Michael Smith.' %}
  </div>
</div>

## Around Point Mugu

<div class="photo-grid">
  {% include figure.liquid path="assets/img/photos/navy-cockpit-denise.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 930px) 290px, 45vw" alt="Denise seated on the flight deck of a Navy aircraft" caption="On the flight deck during an aircraft tour." %}
  {% include figure.liquid path="assets/img/photos/navy-cockpit-airfield.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 930px) 290px, 45vw" alt="Aircraft cockpit looking out over an airfield" caption="Cockpit view across the airfield." %}
  {% include figure.liquid path="assets/img/photos/navy-cargo-bay.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 930px) 290px, 45vw" alt="Interior of a cargo aircraft with exposed ducting and wiring" caption="Inside a cargo bay." %}
  {% include figure.liquid path="assets/img/photos/navy-f14-missile-park.jpg" class="img-fluid rounded z-depth-1 crop-bottom" zoomable=true sizes="(min-width: 930px) 290px, 45vw" alt="An F-14 mounted on a pedestal against a blue sky" caption="An F-14 on display at Missile Park." %}
  {% include figure.liquid path="assets/img/photos/navy-f14-tail-art.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 930px) 290px, 45vw" alt="Aircraft tail fin with Pt Mugu lettering and painted artwork" caption="Point Mugu tail art." %}
  {% include figure.liquid path="assets/img/photos/navy-flightdeck-wide.jpg" class="img-fluid rounded z-depth-1" zoomable=true sizes="(min-width: 930px) 290px, 45vw" alt="Wide view of an aircraft flight deck inside a hangar" caption="Flight deck, parked in the hangar." %}
</div>
