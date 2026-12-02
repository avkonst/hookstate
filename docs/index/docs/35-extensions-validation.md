---
id: extensions-validation
title: State validation
sidebar_label: Validated state
---

import { PreviewSample } from '../src/PreviewSample'

The `Validation` extension allows to validate a state.

<PreviewSample example="plugin-validation" />

A rule receives the value to check and its path. A rule added for an array element applies to every element of the array, and the path tells which element it is checking.

Rules stay with the state until `resetValidations()` removes them all. Components add theirs again when they next render, so call it when the state switches to data that other rules apply to, for example a form editing another kind of record.
