const fs = require("fs");

console.log("Generating HTML...");

const html = `
<!DOCTYPE html>
<html>
<head>
  <title>Node S3 Deploy</title>
</head>
<body>
  <h1>✅ Node deployment to S3 successful!</h1>
  <p>Generated via GitHub Actions.</p>
</body>
</html>
`;

fs.writeFileSync("index.html", html);

console.log("index.html created");