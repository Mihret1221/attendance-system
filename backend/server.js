const express = require("express");
const cors = require("cors");
const app = express();
const db = require("./config/db");

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth"));
app.use("/attendance", require("./routes/attendance"));
app.use("/attendance2", require("./routes/attendance2"));
app.use("/attendance3", require("./routes/attendance3"));
app.use("/attendance4", require("./routes/attendance4"));

app.get("/", (req, res) => {
    res.send("Attendance System Backend Running");
});

app.listen(5000, () => console.log("Server running on port 5000"));