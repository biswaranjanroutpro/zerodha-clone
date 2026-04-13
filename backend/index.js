require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const Holding = require("./models/Holdings");
const Position = require("./models/Positions");
const Order = require("./models/Orders");
const bodyParser = require("body-parser");
const cors = require("cors");

const PORT = process.env.PORT || 3002;
const URL = process.env.MONGO_URL;

const app = express();
app.use(cors());
app.use(express.json());

app.get("/allHoldings", async (req, res) => {
  let allHoldings = await Holding.find({});
  return res.json(allHoldings);
});

app.get("/allPositions", async (req, res) => {
  let allPositions = await Position.find({});
  return res.json(allPositions);
});

app.post("/newOrder", async (req, res) => {
  let newOrder = await Order.create({
    name: req.body.name,
    qty: req.body.qty,
    price: req.body.price,
    mode: req.body.mode,
  });

  return res.send("Order saved!");
});

app.listen(PORT, () => {
  console.log("App started");
  mongoose.connect(URL).then(() => console.log("db connected"));
});