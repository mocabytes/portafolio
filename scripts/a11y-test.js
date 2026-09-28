import pa11y from "pa11y";
import fs from "fs";

const urls = ["http://localhost:4321/"];

async function waitForServer(url, timeoutMs = 120000, intervalMs = 1000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(url);
      if (res.ok) return true;
    } catch {
      // server not up yet
    }
    await new Promise((resolve) => setTimeout(resolve, intervalMs));
  }
  return false;
}

async function runAccessibilityTests() {
  console.log("🔍 Running accessibility tests...\n");

  const serverUp = await waitForServer(urls[0]);
  if (!serverUp) {
    console.error(
      `❌ Server at ${urls[0]} did not respond within 120s. Is it running?`
    );
    process.exit(1);
  }

  const results = [];

  for (const url of urls) {
    try {
      console.log(`Testing: ${url}`);
      const result = await pa11y(url, {
        standard: "WCAG2AA",
        runners: ["axe", "htmlcs"],
        hideElements: ".page-loader, #particles-canvas",
        screenCapture: false,
        timeout: 30000,
        levelCapWhenNeedsReview: "notice",
        includeNotices: true,
        includeWarnings: true,
        chromeLaunchConfig: {
          executablePath: process.env.CHROME_PATH || undefined,
        },
      });

      const errorIssues = result.issues.filter((issue) => issue.type === "error");
      const warningIssues = result.issues.filter(
        (issue) => issue.type === "warning"
      );
      const noticeIssues = result.issues.filter(
        (issue) => issue.type === "notice"
      );

      results.push({
        url,
        issues: errorIssues.length,
        warnings: warningIssues.length,
        notices: noticeIssues.length,
        result,
      });

      if (errorIssues.length === 0) {
        console.log(
          `✅ No errors found for ${url} (${warningIssues.length} warnings, ${noticeIssues.length} notices)\n`
        );
      } else {
        console.log(`❌ Found ${errorIssues.length} issues for ${url}`);
        errorIssues.forEach((issue, index) => {
          console.log(`\n  ${index + 1}. ${issue.type}: ${issue.message}`);
          console.log(`     Context: ${issue.context}`);
          console.log(`     Selector: ${issue.selector}`);
        });
        console.log(
          `\n  (+${warningIssues.length} warnings, ${noticeIssues.length} notices — full detail in report)`
        );
        console.log("\n");
      }
    } catch (error) {
      console.error(`❌ Error testing ${url}:`, error.message);
      results.push({
        url,
        error: error.message,
      });
    }
  }

  // Save results to file
  const reportPath = ".a11y-report.json";
  fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));
  console.log(`📄 Report saved to ${reportPath}`);

  const totalIssues = results.reduce((sum, r) => sum + (r.issues || 0), 0);
  const totalWarnings = results.reduce((sum, r) => sum + (r.warnings || 0), 0);
  const failedUrls = results.filter((r) => r.error);

  console.log(
    `\n📊 Summary: ${totalIssues} errors, ${totalWarnings} warnings (gate fails on errors or URLs that could not be tested)`
  );
  if (failedUrls.length > 0) {
    console.log(
      `🚨 Could not test: ${failedUrls.map((r) => r.url).join(", ")}`
    );
  }

  process.exit(totalIssues > 0 || failedUrls.length > 0 ? 1 : 0);
}

runAccessibilityTests();
