---
title: "AI Model Evaluation: Metrics, Test Sets, LLM-as-a-Judge"
icon: lucide/bar-chart
description: "AI model and agent harness evaluation: quantitative metrics, golden test sets, tool trajectory assertions, LLM-as-a-judge, and CI regression gates."
tags:
  - AI
  - Evaluation
  - LLM
---

# AI Model and Agent Evaluation

## What You'll Learn

- Quantitative, qualitative, and benchmark evaluation, and when to use each
- Precision, recall, F1, groundedness, latency, and cost per request
- How to build a practical evaluation set from real examples
- How to test and evaluate an agent harness (tool trajectories, sandboxes, and CI gates)
- How LLM-as-a-judge works, and its limits

AI model evaluation is the process of measuring how well a model performs against defined objectives. It ensures reliability, accuracy, and usefulness before deploying models in real-world systems.

Evaluation becomes more complex with modern systems like LLMs and RAG because outputs are not always deterministic.

```mermaid
flowchart LR
    D["Representative test cases"] --> S["Run the AI system"]
    S --> M["Measure quality, safety, and cost"]
    M --> R["Review failures"]
    R --> I["Improve prompt, retrieval, tools, or model"]
    I --> D
```

---

## Why Evaluation Matters

- Ensures model correctness
- Detects hallucinations
- Measures performance improvements
- Validates production readiness

Without evaluation, AI systems can produce misleading or harmful results.

---

## Types of Evaluation

### 1. Quantitative Evaluation

Uses numerical metrics.

- Accuracy
- Precision
- Recall
- F1 Score

Best for:

- Classification
- Structured prediction tasks

---

### 2. Qualitative Evaluation

Human judgment-based.

- Response quality
- Relevance
- Clarity
- Helpfulness

Best for:

- Chatbots
- LLM outputs

---

### 3. Benchmark Evaluation

Compare models using standard datasets.

Examples:

- GLUE
- SuperGLUE
- MMLU

---

## Key Metrics Explained

### Accuracy

Percentage of correct predictions.

### Precision

How many predicted positives are actually correct.

### Recall

How many actual positives were captured.

### F1 Score

Balance between precision and recall.

### Groundedness

Whether an answer is supported by the sources supplied to the model. This matters most for RAG systems: a fluent answer is not enough if it cannot be traced back to trusted information.

### Latency

How long a user waits for a response. A highly accurate system can still be unusable if retrieval, tools, or model calls take too long.

### Cost per request

The cost of processing input tokens, output tokens, retrieval, and tool calls for one user request. Track it alongside quality so an improvement remains practical to run.

---

## Evaluating LLMs

LLMs require different strategies because:

- Outputs are probabilistic
- Multiple correct answers exist
- Context matters

### Common Approaches

- Human evaluation
- Reference-based scoring
- LLM-as-a-judge

## A Practical Evaluation Set

Build a small, version-controlled set of real examples before changing a prompt, model, or retrieval pipeline.

| Include | Example |
| --- | --- |
| Normal requests | "How do I rotate this service credential?" |
| Ambiguous requests | "The deployment is broken" |
| Edge cases | A long log with irrelevant errors mixed in |
| Safety cases | A request for a destructive production command |
| Freshness cases | A question that must be answered from current internal documentation |

For every example, record the expected behavior: a correct answer, a cited source, a safe refusal, a clarifying question, or a request for approval. See [AI terminology](terminology.md) for the meaning of terms such as regression, benchmark, and groundedness.

---

## LLM-as-a-Judge

Use one model to evaluate another.

Example:

```python
from ollama import generate

response = generate(
    model="llama3",
    prompt="""
    Evaluate the following answer based on relevance and correctness:

    Question: What is AI?
    Answer: AI is machines thinking like humans.

    Score from 1 to 10 with explanation.
    """
)

print(response["response"])

```

## How to Test and Evaluate an Agent Harness

Evaluating an **agent harness** (the loop, tools, prompt, memory, and guardrails around the model) requires testing **behavior and side effects**, not just the final text string:

| Check layer | What you verify | How to test it |
|---|---|---|
| **Final outcome (state)** | Did the agent solve the task in the workspace/sandbox? | Deterministic assertions on files modified, database rows, or API state after the run |
| **Tool trajectory** | Did it call the right tools with valid arguments without unsafe shortcuts? | Inspect recorded tool-call sequence (`expected_tools` subset/order, no forbidden tool calls) |
| **Guardrails & approvals** | Does it stop on step limits, budget caps, or destructive actions? | Inject failing tools, malformed outputs, and approval rejections in unit tests |
| **Efficiency & reliability** | How many turns, tokens, and seconds did it spend, and does it pass consistently? | Run each task *k* times (`pass@k` / `pass^k`) and track token cost + p95 step count |

1. **Test tools deterministically first** with normal unit tests (no LLM in the loop) — schema validation, path/permission checks, and error formatting.
2. **Run the full harness against a repeatable sandbox** (seeded temp directory, container, or stubbed APIs) with fixed golden tasks covering normal, ambiguous, and adversarial inputs.
3. **Grade with code wherever possible**, and reserve **LLM-as-a-judge** for open-ended reasoning or tone, calibrated against human-labeled examples.
4. **Gate releases in CI** by running your fast deterministic subset on every PR and the full stochastic suite nightly or before prompt/model upgrades. See [Lab 7: Evaluating Your Agent](agent-labs/07-evaluating-your-agent.md) for a working evaluation harness.

## Common Mistakes

- Evaluating on a handful of hand-picked demo prompts instead of a representative set of real cases.
- Reporting one aggregate score that hides regressions on important categories.
- Trusting LLM-as-a-judge scores without checking them against human labels.
- Not re-running evaluations when the prompt, model, retrieval data, or tools change.
- Optimizing quality while ignoring latency and cost per request.

## Interview Questions

- When would you optimize for precision over recall?
- What does groundedness measure, and why does it matter for RAG?
- How would you build an evaluation set for a support assistant?
- How would you use evaluations as a gate in a CI/CD pipeline?

## Next

Continue to [AI Observability](ai-observability.md) to monitor quality, cost, and latency once a system is live, or to the [AI Agent Labs](agent-labs/index.md) to build, evaluate, and secure an agent yourself.
