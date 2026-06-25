const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use(
  "/api/menu",
  require("./routes/menuRoutes")
);

app.use(
  "/api/bills",
  require("./routes/billRoutes")
);

app.get("/", (req, res) => {
  res.send("Restaurant Billing API");
});

app.listen(5000, () => {
  console.log(
    "Server running on port 5000"
  );
});