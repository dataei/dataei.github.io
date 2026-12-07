---
layout: page
title: Temporal Learning in Spiking Networks
description: Training spiking neural networks to answer with their first spike, and measuring what that speed costs in accuracy.
img: assets/img/projects/temporal-snn.png
importance: 3
category: research
---

<p class="project-meta">Course research project · ECE 110: Brain-Inspired Machine Learning with Prof. Jason Eshraghian, UC Santa Cruz · with Paul Lee · presented March 2026</p>

<p class="project-links">
  <a href="https://github.com/dataei/temporal-learning-snntorch"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a>
  <a href="#results"><i class="fa-solid fa-chart-simple" aria-hidden="true"></i> Results</a>
</p>

Most neural networks answer with a number. A spiking neural network answers with timing: which neuron fires, and when. This project compared two ways of reading that answer in [snnTorch](https://snntorch.readthedocs.io/). Rate coding counts activity over a fixed window. Temporal coding takes the first output neuron to spike as the decision, so the network can answer before the window ends.

{% include figure.liquid loading="eager" path="assets/img/projects/temporal-snn.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Illustration of spike trains from several output neurons, with the earliest spike marked as the decision" caption="Illustration of first-spike decoding: the earliest output spike decides the class, and its timing is the time-to-decision." %}

## What we did

- Built convolutional spiking networks from leaky integrate-and-fire neurons, trained with surrogate gradients.
- Trained the temporal version with a first-spike loss, which asks the correct output neuron to fire at a target time step and the others to wait, then classified by the earliest output spike. We tried target steps of 3, 6, and 10, expecting a later target to give the network more time to gather evidence. The results below use 6.
- Trained rate-coded counterparts that read their answer from the full window of 25 time steps.
- Ran both on four datasets of increasing difficulty: MNIST, the DVS Gesture event-camera dataset, and two spoken-word datasets encoded as spikes, Spiking Heidelberg Digits (SHD) and Spiking Speech Commands (SSC). Every input was binned into 25 time steps with the preprocessing cached, and both versions used the same optimizer and simulation window.

## What we measured

Accuracy alone misses the point of temporal coding, so each run also tracked **time-to-decision**, the step at which the first output spike arrives, and the **mean number of spikes per input** across all layers, a rough stand-in for energy use on neuromorphic hardware.

<h2 id="results">Results</h2>

{% include snn_results.liquid %}

- **Sooner and sparser.** Temporal coding answered about 40 to 68 percent sooner than the 25-step window that rate coding needs, and it fired fewer spikes on every dataset, about half as many on the two audio datasets.
- **Less accurate.** On MNIST the cost was about four points (94.7% against 99.0%). On SHD it was sixteen (42.4% against 58.7%).
- **Harder to train.** On SHD, temporal accuracy kept climbing through ten epochs: 12.3% after the first, 26.3% after five, and 42.4% after ten. On SSC it reached 8.8% after five epochs and slipped back to 6.3% by the tenth. On DVS Gesture it reached only 8.3%, about what guessing would score across 11 gesture classes.

Our conclusion was that rate coding is the more stable choice, and that temporal coding earns its place on edge neuromorphic hardware, where latency and energy matter more than the last points of accuracy.
