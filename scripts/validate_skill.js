#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
  "id": "432",
  "slug": "prj-structured-behavioral-interview",
  "title": "Conducting Calibration-Ready Structured Behavioral Interviews",
  "description": "Designs structured behavioral interview guides with standardized STAR+L prompts, follow-up probes, and anchored scoring rubrics to maximize predictive validity and reduce interviewer bias.",
  "category": "Operations, Projects & Leadership",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Role Scorecard",
      "detail": "Assigned competencies and target level expectations for this interview stage."
    },
    {
      "field": "Interview Duration",
      "detail": "Total minutes allocated (typically 45 or 60 minutes) including candidate Q&A."
    },
    {
      "field": "Level Bar",
      "detail": "Scope, ambiguity, and autonomy expected at the target career level."
    },
    {
      "field": "Panel Members",
      "detail": "Interviewer roles and whether a shadow interviewer is attending."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Select 2-3 Target Competencies for the Session",
      "actions": [
        "Focus each 45-60 minute interview on at most 2-3 competencies to allow deep probing.",
        "Reserve 5 minutes for rapport/intro and 10 minutes at the end for candidate questions."
      ]
    },
    {
      "stepTitle": "Write Behavioral Prompts and Follow-Up Probes",
      "actions": [
        "Craft open-ended prompts starting with 'Tell me about a time when...' tied to real role scenarios.",
        "Prepare 3-4 probing follow-ups to uncover individual ownership ('What did YOU specifically do vs. the team?'), trade-offs, and measurable results."
      ]
    },
    {
      "stepTitle": "Build a 1-4 Anchored Scoring Rubric",
      "actions": [
        "Define concrete observable evidence for 1 (Strong No), 2 (No / Below Bar), 3 (Yes / Meets Bar), and 4 (Strong Yes / Raises Bar).",
        "Include red-flag indicators (e.g., blaming others, inability to name metrics or learnings) and green-flag indicators."
      ]
    },
    {
      "stepTitle": "Execute the Interview and Capture Verbatim Evidence",
      "actions": [
        "Guide candidates using STAR+L (Situation, Task, Action, Result, Learning) and redirect hypothetical answers back to real examples.",
        "Record verbatim quotes and concrete metrics in notes rather than subjective adjectives."
      ]
    },
    {
      "stepTitle": "Submit Blind Scorecards and Run Calibration Debrief",
      "actions": [
        "Require all interviewers to submit ratings and evidence within 24 hours before viewing peer notes.",
        "In debrief, review evidence competency-by-competency rather than letting the highest-paid person dominate."
      ]
    }
  ],
  "rules": [
    "Time Allocation (45 min): 3 min Intro + 32 min Structured Probes (2-3 questions) + 10 min Candidate Q&A.",
    "Blind Submission Rule: 100% of scorecards must be locked before the debrief meeting starts.",
    "Hiring Bar Rule: a 'No Hire' or '1' rating with concrete evidence cannot be overruled without explicit Hiring Manager + Bar Raiser review."
  ],
  "pitfalls": [
    "Accepting 'we did X' answers without probing what the candidate personally owned and executed.",
    "Spending 25 minutes on small talk and rushing through one shallow behavioral question.",
    "Evaluating based on likability or shared background ('halo/horn effect') instead of rubric evidence."
  ],
  "checklist": [
    "Structured Interview Guide with 2-3 behavioral prompts and probing follow-ups.",
    "1-4 Anchored Scoring Rubric with red/green behavioral indicators.",
    "Interviewer note-taking template focused on STAR+L verbatim evidence.",
    "Debrief agenda and blind-submission rules."
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
