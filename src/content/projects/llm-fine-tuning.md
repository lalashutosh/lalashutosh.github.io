---
title: LLM fine-tuning pipeline on HPC
summary: 4-bit LoRA training on a single 32 GB GPU
kind: project
order: 3
date: Mar 2026
context: PyTorch, LoRA/PEFT, K-means, Slurm
---
I selected 500 of about 1,500 research papers by K-means clustering of text embeddings, then used a 14B teacher model to turn them into 500 training examples for a 12B student model.

Training used 4-bit LoRA on a single 32 GB GPU. 40% of the training mix covers missing or cut-off evidence.
