const fs = require("fs");
const path = require("path");

function readJSON(filePath) {
  const fullPath = path.join(__dirname, "..", "data", filePath);
  const data = fs.readFileSync(fullPath, "utf-8");
  return JSON.parse(data);
}

function writeJSON(filePath, data) {
  const fullPath = path.join(__dirname, "..", "data", filePath);
  fs.writeFileSync(fullPath, JSON.stringify(data, null, 2));
}

module.exports = {
  readJSON,
  writeJSON
};
