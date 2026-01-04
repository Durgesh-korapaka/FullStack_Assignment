const express = require("express");
const cors = require("cors");

require("./models/user");
require("./models/course");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth/register", require("./routes/auth/register"));
app.use("/api/auth/login", require("./routes/auth/login"));
app.use("/api/courses", require("./routes/courses"));


module.exports = app;
