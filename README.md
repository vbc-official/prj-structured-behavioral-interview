# Conducting Calibration-Ready Structured Behavioral Interviews (Tổ chức phỏng vấn hành vi có cấu trúc sẵn sàng cho Calibration)

> **Category / Danh mục:** Operations, Projects & Leadership | **Repository:** `vbc-official/prj-structured-behavioral-interview` | **License:** MIT

- **EN:** Designs structured behavioral interview guides with standardized STAR+L prompts, follow-up probes, and anchored scoring rubrics to maximize predictive validity and reduce interviewer bias.
- **VI:** **Tổ chức phỏng vấn hành vi có cấu trúc sẵn sàng cho Calibration** - Thiết kế bộ câu hỏi phỏng vấn hành vi theo khung STAR+L, câu hỏi đào sâu và thang điểm neo chuẩn để tối đa hóa độ chính xác dự báo và giảm thiên kiến người phỏng vấn.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Conducting Calibration-Ready Structured Behavioral Interviews** (**Tổ chức phỏng vấn hành vi có cấu trúc sẵn sàng cho Calibration**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Standardizing an ad-hoc interview process where interviewers improvise questions and rely on gut feel.
- Training hiring managers and peer interviewers before launching a high-volume or senior search.
- Improving debrief quality where candidates currently receive conflicting or unsubstantiated feedback.

**Sample Prompts (EN / VI):**
- *"Use `prj-structured-behavioral-interview` to execute Conducting Calibration-Ready Structured Behavioral Interviews for my current project."*
- *"Áp dụng skill `prj-structured-behavioral-interview` (Tổ chức phỏng vấn hành vi có cấu trúc sẵn sàng cho Calibration) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Conducting Calibration-Ready Structured Behavioral Interviews."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Past behavior in comparable situations is the strongest predictor of future job performance; avoid hypothetical 'what would you do' questions.
- Ask every candidate for the same role the same core questions to enable fair, apples-to-apples comparison.
- Submit independent written scorecards before reading anyone else's feedback to prevent anchoring bias.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Role Scorecard** | Assigned competencies and target level expectations for this interview stage. |
| **Interview Duration** | Total minutes allocated (typically 45 or 60 minutes) including candidate Q&A. |
| **Level Bar** | Scope, ambiguity, and autonomy expected at the target career level. |
| **Panel Members** | Interviewer roles and whether a shadow interviewer is attending. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Role Scorecard": "<Assigned competencies and target level expectati>",
  "Interview Duration": "<Total minutes allocated (typically 45 or 60 minu>",
  "Level Bar": "<Scope, ambiguity, and autonomy expected at the t>",
  "Panel Members": "<Interviewer roles and whether a shadow interview>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Select 2-3 Target Competencies for the Session
  - Focus each 45-60 minute interview on at most 2-3 competencies to allow deep probing.
  - Reserve 5 minutes for rapport/intro and 10 minutes at the end for candidate questions.

### Step 2: Write Behavioral Prompts and Follow-Up Probes
  - Craft open-ended prompts starting with 'Tell me about a time when...' tied to real role scenarios.
  - Prepare 3-4 probing follow-ups to uncover individual ownership ('What did YOU specifically do vs. the team?'), trade-offs, and measurable results.

### Step 3: Build a 1-4 Anchored Scoring Rubric
  - Define concrete observable evidence for 1 (Strong No), 2 (No / Below Bar), 3 (Yes / Meets Bar), and 4 (Strong Yes / Raises Bar).
  - Include red-flag indicators (e.g., blaming others, inability to name metrics or learnings) and green-flag indicators.

### Step 4: Execute the Interview and Capture Verbatim Evidence
  - Guide candidates using STAR+L (Situation, Task, Action, Result, Learning) and redirect hypothetical answers back to real examples.
  - Record verbatim quotes and concrete metrics in notes rather than subjective adjectives.

### Step 5: Submit Blind Scorecards and Run Calibration Debrief
  - Require all interviewers to submit ratings and evidence within 24 hours before viewing peer notes.
  - In debrief, review evidence competency-by-competency rather than letting the highest-paid person dominate.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Time Allocation (45 min): 3 min Intro + 32 min Structured Probes (2-3 questions) + 10 min Candidate Q&A.
- Blind Submission Rule: 100% of scorecards must be locked before the debrief meeting starts.
- Hiring Bar Rule: a 'No Hire' or '1' rating with concrete evidence cannot be overruled without explicit Hiring Manager + Bar Raiser review.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Accepting 'we did X' answers without probing what the candidate personally owned and executed.
- [!] Spending 25 minutes on small talk and rushing through one shallow behavioral question.
- [!] Evaluating based on likability or shared background ('halo/horn effect') instead of rubric evidence.

### Verification Checklist
- [ ] Structured Interview Guide with 2-3 behavioral prompts and probing follow-ups.
- [ ] 1-4 Anchored Scoring Rubric with red/green behavioral indicators.
- [ ] Interviewer note-taking template focused on STAR+L verbatim evidence.
- [ ] Debrief agenda and blind-submission rules.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/prj-structured-behavioral-interview.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\prj-structured-behavioral-interview` (Windows) or `~/.gemini/config/plugins/prj-structured-behavioral-interview` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/prj-structured-behavioral-interview/` into `.agents/skills/prj-structured-behavioral-interview` or `.claude/skills/prj-structured-behavioral-interview`.

### Repository Layout / Cấu trúc tệp
```text
prj-structured-behavioral-interview/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/prj-structured-behavioral-interview/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
