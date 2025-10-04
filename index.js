const express = require("express");
const connectDB = require("./db");
const logRequest = require("./logger");
const bookRoutes = require("./routes/books.js");

const app = express();
const port = 7000;

// Connect to MongoDB


// Middleware
app.use(express.json());
app.use(logRequest);

// Routes
// app.get("/", (req, res) => res.send("📚 Library API Home"));
app.use("/books", bookRoutes);


// connect Db then Start server
connectDB().then ( () => {
 app.listen(port, () => {
  console.log(`🚀 Server running on http://localhost:${port}`);
});
});

