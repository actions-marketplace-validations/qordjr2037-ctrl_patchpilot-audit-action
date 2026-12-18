// Package npmaudit parses the JSON written by "npm audit --json" (npm 7+ format,
// and the older npm 6 "advisories" format) and orders the vulnerable packages
// so the safe fixes and the breaking major upgrades are easy to tell apart.
package npmaudit

import (
	"encoding/json"
	"fmt"
	"io"
	"sort"
	"strings"
)

var severityRank = map[string]int{"info": 0, "low": 1, "moderate": 2, "high": 3, "critical": 4}

// SeverityRank returns 0..4 for info..critical and -1 for an unknown name.
func SeverityRank(s string) int {
	if r, ok := severityRank[strings.ToLower(s)]; ok {
		return r
	}
	return -1
}

// Fix describes how a vulnerable package can be fixed.
type Fix struct {
	Available bool
	Name      string
	Version   string
	Major     bool
}

// String returns the fix as a short instruction.
func (f Fix) String() string {
	switch {
	case !f.Available:
		return "no fix published"
	case f.Name == "":
		return "npm audit fix"
	case f.Major:
		return "major upgrade: " + f.Name + "@" + f.Version
	default:
		return "upgrade: " + f.Name + "@" + f.Version
	}
}

// Vuln is one vulnerable package from the report.
type Vuln struct {
	Name     string
	Severity string
	Range    string
	Fix      Fix
	Titles   []string
	Via      []string
}

// Report is a parsed npm audit report.
type Report struct {
	Vulns []Vuln
	Error string
}

type rawFix struct {
	Name    string `json:"name"`
	Version string `json:"version"`
	Major   bool   `json:"isSemVerMajor"`
}

type rawVuln struct {
	Name         string            `json:"name"`
	Severity     string            `json:"severity"`
	Range        string            `json:"range"`
	Via          []json.RawMessage `json:"via"`
	FixAvailable json.RawMessage   `json:"fixAvailable"`
}

type rawAdvisory struct {
	ModuleName         string `json:"module_name"`
	Severity           string `json:"severity"`
	Title              string `json:"title"`
	VulnerableVersions string `json:"vulnerable_versions"`
	PatchedVersions    string `json:"patched_versions"`
}

type rawReport struct {
	Vulnerabilities map[string]rawVuln     `json:"vulnerabilities"`
	Advisories      map[string]rawAdvisory `json:"advisories"`
	Error           *struct {
		Code    string `json:"code"`
		Summary string `json:"summary"`
	} `json:"error"`
}

// Parse reads npm audit --json output.
func Parse(r io.Reader) (*Report, error) {
	var raw rawReport
	if err := json.NewDecoder(r).Decode(&raw); err != nil {
		return nil, fmt.Errorf("npmaudit: %w", err)
	}
	rep := &Report{}
	if raw.Error != nil {
		rep.Error = raw.Error.Summary
		if rep.Error == "" {
			rep.Error = raw.Error.Code
		}
	}
	for name, v := range raw.Vulnerabilities {
		if v.Name == "" {
			v.Name = name
		}
		out := Vuln{Name: v.Name, Severity: v.Severity, Range: v.Range}
		for _, via := range v.Via {
			var s string
			if json.Unmarshal(via, &s) == nil {
				out.Via = append(out.Via, s)
				continue
			}
			var o struct {
				Title string `json:"title"`
			}
			if json.Unmarshal(via, &o) == nil && o.Title != "" {
				out.Titles = append(out.Titles, o.Title)
			}
		}
		var b bool
		var f rawFix
		if json.Unmarshal(v.FixAvailable, &b) == nil {
			out.Fix.Available = b
		} else if json.Unmarshal(v.FixAvailable, &f) == nil && f.Name != "" {
			out.Fix = Fix{Available: true, Name: f.Name, Version: f.Version, Major: f.Major}
		}
		rep.Vulns = append(rep.Vulns, out)
	}
	for _, a := range raw.Advisories {
		out := Vuln{Name: a.ModuleName, Severity: a.Severity, Range: a.VulnerableVersions, Titles: []string{a.Title}}
		if a.PatchedVersions != "" && a.PatchedVersions != "<0.0.0" {
			out.Fix = Fix{Available: true}
		}
		rep.Vulns = append(rep.Vulns, out)
	}
	sort.SliceStable(rep.Vulns, func(i, j int) bool {
		a, b := SeverityRank(rep.Vulns[i].Severity), SeverityRank(rep.Vulns[j].Severity)
		if a != b {
			return a > b
		}
		return rep.Vulns[i].Name < rep.Vulns[j].Name
	})
	return rep, nil
}

// Breaking returns the packages whose only fix is a major-version upgrade.
func (r *Report) Breaking() []Vuln {
	var out []Vuln
	for _, v := range r.Vulns {
		if v.Fix.Major {
			out = append(out, v)
		}
	}
	return out
}

// AtLeast reports whether any package has severity at or above min.
func (r *Report) AtLeast(min string) bool {
	lim := SeverityRank(min)
	if lim < 0 {
		return false
	}
	for _, v := range r.Vulns {
		if SeverityRank(v.Severity) >= lim {
			return true
		}
	}
	return false
}

func cell(s string) string { return strings.ReplaceAll(s, "|", "/") }

// Markdown renders the report as a Markdown table ordered by severity.
func (r *Report) Markdown() string {
	var b strings.Builder
	b.WriteString("## npm audit summary\n\n")
	if r.Error != "" {
		b.WriteString("npm audit failed: " + r.Error + "\n\n")
	}
	if len(r.Vulns) == 0 {
		if r.Error == "" {
			b.WriteString("No known vulnerable npm packages.\n")
		}
		return b.String()
	}
	b.WriteString("| Package | Severity | Installed range | Fix | Advisory |\n|---|---|---|---|---|\n")
	for _, v := range r.Vulns {
		adv := ""
		if len(v.Titles) > 0 {
			adv = v.Titles[0]
		} else if len(v.Via) > 0 {
			adv = "via " + strings.Join(v.Via, ", ")
		}
		fmt.Fprintf(&b, "| %s | %s | %s | %s | %s |\n", cell(v.Name), cell(v.Severity), cell(v.Range), cell(v.Fix.String()), cell(adv))
	}
	fmt.Fprintf(&b, "\n%d vulnerable package(s); %d can only be fixed with a major-version upgrade that may break code.\n", len(r.Vulns), len(r.Breaking()))
	return b.String()
}
