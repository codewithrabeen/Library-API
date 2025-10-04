const fs = require("fs");

function logRequest(req, res, next) {
  const requestID = Date.now() + "-" + Math.floor(Math.random() * 1000);
  const logData = `ID: ${requestID} | Method: ${req.method} | URL: ${req.url} | Date: ${new Date().toLocaleString()}\n`;

  fs.appendFile("logger.log", logData, (err) => {
    if (err) console.error("Logging error:", err);
  });

  next();
}

module.exports = logRequest;
