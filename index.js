const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const app = express();
const port = process.env.PORT || 3000;

dotenv.config();

// middlewares
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("activity tracker server is running");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
