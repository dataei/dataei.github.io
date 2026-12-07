---
layout: page
title: A Spiking Neuron in Verilog
description: An 8-bit leaky integrate-and-fire neuron written in Verilog for Tiny Tapeout.
img: assets/img/projects/lif-neuron.png
importance: 3
category: engineering
---

<p class="project-meta">Course project · ECE 110: Brain-Inspired Machine Learning, UC Santa Cruz · built on the Tiny Tapeout template</p>

<p class="project-links">
  <a href="https://github.com/dataei/tt09-verilog-ece110-proj"><i class="fa-brands fa-github" aria-hidden="true"></i> Code</a>
</p>

A leaky integrate-and-fire (LIF) neuron is the simplest useful model of a biological neuron, and it is small enough to fit on a single Tiny Tapeout tile. This project implements one in Verilog.

{% include figure.liquid loading="eager" path="assets/img/projects/lif-neuron.png" class="img-fluid rounded z-depth-1" zoomable=true alt="Plot of an 8-bit membrane state rising and decaying with a stepped input current, with spikes where it crosses the threshold" caption="Membrane state and spike output for a stepped input, simulated in Python from the Verilog update rule." %}

## How it works

On every clock edge the neuron does two things:

- **Integrate and leak.** The new membrane state is the 8-bit input current plus half of the previous state. Steady input pushes the membrane up, and without input it decays.
- **Fire.** When the membrane state reaches the threshold, the spike output goes high.

The design is split into two modules: `lif`, which holds the neuron logic, and `tt_um_lif`, the wrapper that connects it to the Tiny Tapeout pins.

## Pins

| Pins      | Direction | Meaning                      |
| --------- | --------- | ---------------------------- |
| `ui[7:0]` | input     | Input current                |
| `uo[7:0]` | output    | Membrane state, visible live |
| `uio[7]`  | output    | Spike                        |

## Testing

I drive the input with simple patterns and watch the membrane and spike outputs: zero input, a small constant input that never reaches threshold, a large constant input that does, and a step that turns on and off so both charging and leaking are visible. The design also runs through the Tiny Tapeout build in GitHub Actions.
