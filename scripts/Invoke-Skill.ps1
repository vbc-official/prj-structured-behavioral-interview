<#
.SYNOPSIS
PowerShell runner for standalone skill repository prj-structured-behavioral-interview.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/prj-structured-behavioral-interview'
)

$ErrorActionPreference = 'Stop'
$SkillId = '432'
$SkillSlug = 'prj-structured-behavioral-interview'
$RepoUrl = 'https://github.com/vbc-official/prj-structured-behavioral-interview.git'

$RequiredInputs = @(
    @{ Field = 'Role Scorecard'; Detail = 'Assigned competencies and target level expectations for this interview stage.' },
    @{ Field = 'Interview Duration'; Detail = 'Total minutes allocated (typically 45 or 60 minutes) including candidate Q&A.' },
    @{ Field = 'Level Bar'; Detail = 'Scope, ambiguity, and autonomy expected at the target career level.' },
    @{ Field = 'Panel Members'; Detail = 'Interviewer roles and whether a shadow interviewer is attending.' }
)
$Checklist = @(
    'Structured Interview Guide with 2-3 behavioral prompts and probing follow-ups.',
    '1-4 Anchored Scoring Rubric with red/green behavioral indicators.',
    'Interviewer note-taking template focused on STAR+L verbatim evidence.',
    'Debrief agenda and blind-submission rules.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Conducting Calibration-Ready Structured Behavioral Interviews'
            Category = 'Operations, Projects & Leadership'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
