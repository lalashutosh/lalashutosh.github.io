---
title: COVID-19 detection from chest X-rays
summary: A CNN against a PCA baseline
kind: project
order: 5
context: TensorFlow, scikit-learn, PCA
---
I trained a CNN and a PCA + logistic regression baseline on a public set of 15,153 scans, balancing the classes by augmentation.

On the balanced data the CNN reached 96.9% test accuracy, against 85.0% for the baseline.
