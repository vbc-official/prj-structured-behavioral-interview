import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
