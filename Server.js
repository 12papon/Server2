const express = require("express");
const router = require("./router/router");
const cors = require("cors");
const corsOptions = require("./utils/allowOrigin");
const connectDB = require("./Config/Db");
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();
app.use(cors(corsOptions));
connectDB();
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "up")));
app.use("/", router);

app.listen(process.env.PORT, () => {
  console.log(`Server Listen to port: ${process.env.PORT}`);
});
