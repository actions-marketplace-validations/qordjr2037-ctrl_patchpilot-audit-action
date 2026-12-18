package npmaudit

import (
	"strings"
	"testing"
)

const sample = `{"auditReportVersion":2,"vulnerabilities":{
"lodash":{"name":"lodash","severity":"high","range":"<=4.17.20","via":[{"title":"Command Injection in lodash"}],"fixAvailable":true},
"minimist":{"name":"minimist","severity":"critical","range":"<=0.2.3","via":[{"title":"Prototype Pollution in minimist"}],"fixAvailable":{"name":"mkdirp","version":"1.0.4","isSemVerMajor":true}},
"mkdirp":{"name":"mkdirp","severity":"critical","range":"0.4.1 - 0.5.1","via":["minimist"],"fixAvailable":{"name":"mkdirp","version":"1.0.4","isSemVerMajor":true}}}}`

func TestParse(t *testing.T) {
	r, err := Parse(strings.NewReader(sample))
	if err != nil {
		t.Fatal(err)
	}
	if len(r.Vulns) != 3 || r.Vulns[2].Name != "lodash" {
		t.Fatalf("order: %+v", r.Vulns)
	}
	if n := len(r.Breaking()); n != 2 {
		t.Fatalf("breaking %d", n)
	}
	if !r.AtLeast("critical") || r.AtLeast("bogus") {
		t.Fatal("AtLeast")
	}
	md := r.Markdown()
	if !strings.Contains(md, "major upgrade: mkdirp@1.0.4") || !strings.Contains(md, "via minimist") || !strings.Contains(md, "| lodash | high | <=4.17.20 | npm audit fix |") {
		t.Fatal(md)
	}
}

func TestNpm6(t *testing.T) {
	r, err := Parse(strings.NewReader(`{"advisories":{"1":{"module_name":"lodash","severity":"high","title":"Prototype Pollution","vulnerable_versions":"<4.17.12","patched_versions":">=4.17.12"}}}`))
	if err != nil || len(r.Vulns) != 1 || !r.Vulns[0].Fix.Available {
		t.Fatal(err, r)
	}
}
