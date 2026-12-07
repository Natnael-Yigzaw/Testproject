const express = require("express");
const helmet = require("helmet");
const connectDb = require("./config/db");
const userRoute = require("./routes/UserRoute");
const PORT = process.env.PORT || 4500;

connectDb();
const app = express();

// Security headers: prevent clickjacking / UI redressing
app.use(
  helmet({
    frameguard: { action: "deny" },
    contentSecurityPolicy: false,
  })
);
app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", "frame-ancestors 'none'");
  next();
});

app.use("/users", userRoute);

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
