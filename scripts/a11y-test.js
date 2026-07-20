const pa11y = require('pa11y');
const fs = require('fs');

const urls = [
  'http://localhost:4321/',
];

async function runAccessibilityTests() {
  console.log('🔍 Running accessibility tests...\n');
  
  const results = [];
  
  for (const url of urls) {
    try {
      console.log(`Testing: ${url}`);
      const result = await pa11y(url, {
        standard: 'WCAG2AA',
        runners: [
          'axe',
          'htmlcs'
        ],
        rules: [
          'WCAG2AA.Principle1',
          'WCAG2AA.Principle2',
          'WCAG2AA.Principle3',
          'WCAG2AA.Principle4'
        ],
        hideElements: '.page-loader, #particles-canvas',
        screenCapture: false,
        timeout: 30000
      });
      
      results.push({
        url,
        issues: result.issues.length,
        result
      });
      
      if (result.issues.length === 0) {
        console.log(`✅ No issues found for ${url}\n`);
      } else {
        console.log(`❌ Found ${result.issues.length} issues for ${url}`);
        result.issues.forEach((issue, index) => {
          console.log(`\n  ${index + 1}. ${issue.type}: ${issue.message}`);
          console.log(`     Context: ${issue.context}`);
          console.log(`     Selector: ${issue.selector}`);
        });
        console.log('\n');
      }
    } catch (error) {
      console.error(`❌ Error testing ${url}:`, error.message);
      results.push({
        url,
        error: error.message
      });
    }
  }
  
  // Save results to file
  const reportPath = '.a11y-report.json';
  fs.writeFileSync(reportPath, JSON.stringify(results, null, 2));
  console.log(`📄 Report saved to ${reportPath}`);
  
  const totalIssues = results.reduce((sum, r) => sum + (r.issues || 0), 0);
  console.log(`\n📊 Summary: ${totalIssues} total accessibility issues found`);
  
  process.exit(totalIssues > 0 ? 1 : 0);
}

runAccessibilityTests();
