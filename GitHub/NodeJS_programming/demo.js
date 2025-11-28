const express = require("express");
const app = express();

// Basic route
app.get("/", (req, res) => {
  res.send("Hello from Express!");
});

// Start server
const PORT = 5050;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`); 
});