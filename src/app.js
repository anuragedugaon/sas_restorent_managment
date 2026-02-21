const express = require("express");
const authRoutes = require("./routes/auth.routes");

// const app = express();
// app.use(express.json());

// app.use("/api/auth", authRoutes);

// module.exports = app;
const app = express();

app.use(express.json());

app.use("/api/auth", authRoutes);

// ❌ 404 (no controller needed)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    code: 404,
    label: "NOT_FOUND",
    message: "API not found"
  });
});

// 🔥 central handler (ALWAYS LAST)
app.use(require("../src/middlewares/errorMiddleware"));

module.exports = app;
