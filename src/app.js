const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", require("./routes/auth.route"));
app.use("/admin", require("./routes/admin.route"));
app.use("/dosen", require("./routes/dosen.route"));
app.use("/mahasiswa", require("./routes/mahasiswa.route"));

module.exports = app;