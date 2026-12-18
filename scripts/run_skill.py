#!/usr/bin/env python3
"""Python runner and input validator for prj-structured-behavioral-interview."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
