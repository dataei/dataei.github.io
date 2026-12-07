---
layout: page
title: Temporal Learning in Spiking Networks
description: Training spiking neural networks to answer with their first spike, and measuring how quickly they decide.
img: assets/img/projects/temporal-snn.png
importance: 3
category: research
---

<p class="project-meta">Course research project · Brain-Inspired Machine Learning with Prof. Jason Eshraghian, UC Santa Cruz · with Paul Lee</p>

<p class="project-links">
  <a href="https://github.com/dataei/temporal-learning-snntorch"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a>
</p>

Most neural networks answer with a number. A spiking neural network answers with timing: which neuron fires, and when. This project explored temporal coding in [snnTorch](https://snntorch.readthedocs.io/), where the network's decision is simply the output neuron that spikes first.

{% include figure.liquid loading="eager" path="assets/img/projects/temporal-snn.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Illustration of spike trains from several output neurons, with the earliest spike marked as the decision" caption="Illustration of first-spike decoding: the earliest output spike decides the class, and its timing is the time-to-decision." %}

## What we did

- Built convolutional spiking networks from leaky integrate-and-fire neurons, trained with surrogate gradients.
- Trained with a temporal loss that rewards the correct output neuron for firing early, then classified by earliest first spike.
- Compared that temporal readout with rate-based readouts that count spikes or read membrane potential.
- Ran the experiments on three datasets: MNIST with a latency code, the DVS Gesture event-camera dataset, and the Spiking Heidelberg Digits audio dataset.

## What we measured

Accuracy alone misses the point of temporal coding, so each run also tracked **time-to-decision**, the step at which the first output spike arrives, and the **total number of spikes**, a rough stand-in for energy use on neuromorphic hardware.
