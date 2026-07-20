---
name: explain-request-flow
description: Traces a Node.js API endpoint from its route through the service and data store. Use when explaining how an API request works.
argument-hint: "[HTTP method and endpoint]"
disable-model-invocation: true
allowed-tools: Read, Grep, Glob
---

Analyse this API endpoint:

$ARGUMENTS

Do not modify any files.

Trace the endpoint using this structure:

## Route

Identify the route file, HTTP method and route path.

## Service

Identify the service function called by the route.

## Data access

Identify how the service reads or changes data.

## Complete flow

Explain the request-to-response flow in numbered steps.

## Evidence

List the relevant file paths and functions.

## Risks

Mention missing validation, error handling or other risks.

Only state findings supported by the code.