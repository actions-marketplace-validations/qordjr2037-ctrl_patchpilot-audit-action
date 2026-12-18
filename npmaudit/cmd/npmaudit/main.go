// Command npmaudit prints an npm audit report as a Markdown table.
//
//	npm audit --json > audit.json
//	go run github.com/qordjr2037-ctrl/patchpilot-audit-action/npmaudit/cmd/npmaudit@latest -fail-on high audit.json
package main

import (
	"flag"
	"fmt"
	"io"
	"os"

	"github.com/qordjr2037-ctrl/patchpilot-audit-action/npmaudit"
)

func main() {
	failOn := flag.String("fail-on", "none", "exit 1 when a package is at or above this severity: low, moderate, high, critical")
	flag.Parse()
	var in io.Reader = os.Stdin
	if flag.NArg() > 0 {
		f, err := os.Open(flag.Arg(0))
		if err != nil {
			fmt.Fprintln(os.Stderr, err)
			os.Exit(2)
		}
		defer f.Close()
		in = f
	}
	rep, err := npmaudit.Parse(in)
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(2)
	}
	fmt.Print(rep.Markdown())
	if rep.AtLeast(*failOn) {
		fmt.Fprintln(os.Stderr, "vulnerabilities at or above "+*failOn)
		os.Exit(1)
	}
}
