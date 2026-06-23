const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const db = require("./src/config/db");
const cookie = require("cookie-parser");

dotenv.config();

db();

const app = express();
app.use(express.json());
app.use(express.urlencoded({extended : true}));
app.use(cors());
app.use(cookie());

app.listen(process.env.PORT, () => {
    console.log(`Server Started Running on ${process.env.PORT}`)
})

