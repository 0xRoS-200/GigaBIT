const fs = require('fs');

try {
  const data = JSON.parse(fs.readFileSync('eslint-report.json', 'utf8'));
  let totalErrors = 0;
  let totalWarnings = 0;
  data.forEach(file => {
    if (file.errorCount > 0 || file.warningCount > 0) {
      console.log(`File: ${file.filePath}`);
      file.messages.forEach(msg => {
        console.log(`  Line ${msg.line}:${msg.column} - ${msg.severity === 2 ? 'Error' : 'Warning'}: ${msg.message} (${msg.ruleId})`);
      });
      totalErrors += file.errorCount;
      totalWarnings += file.warningCount;
    }
  });
  console.log(`\nTotal Errors: ${totalErrors}, Total Warnings: ${totalWarnings}`);
} catch (e) {
  console.error("Error reading or parsing eslint-report.json:", e);
}
