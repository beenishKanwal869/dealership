const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL || "mongodb://localhost:27017/dealerships");
const Dealer = mongoose.model("Dealer", new mongoose.Schema({
  id: Number, full_name: String, city: String, state: String, address: String }));
const Review = mongoose.model("Review", new mongoose.Schema({
  id: Number, dealership: Number, name: String, review: String, car_make: String, car_model: String, purchase_date: String, car_year: Number }));

const seed = async () => {
  if (await Dealer.countDocuments()) return;
  await Dealer.insertMany([
    { id: 1, full_name: "Midwest Motors", city: "Wichita", state: "Kansas", address: "100 Market St" },
    { id: 2, full_name: "Lone Star Autos", city: "Austin", state: "Texas", address: "22 Congress Ave" },
    { id: 3, full_name: "Prairie Cars", city: "Topeka", state: "Kansas", address: "9 Kansas Ave" }]);
  await Review.create({ id: 1, dealership: 1, name: "Sam", review: "Fantastic services", car_make: "Toyota", car_model: "Camry" });
};
mongoose.connection.once("open", seed);

const hide = "-_id -__v";
app.get("/fetchDealers", async (_, res) => res.json(await Dealer.find({}, hide)));
app.get("/fetchDealers/:state", async (req, res) => res.json(await Dealer.find({ state: req.params.state }, hide)));
app.get("/fetchDealer/:id", async (req, res) => res.json(await Dealer.findOne({ id: +req.params.id }, hide)));
app.get("/fetchReviews/dealer/:id", async (req, res) => res.json(await Review.find({ dealership: +req.params.id }, hide).lean()));
app.post("/insert_review", async (req, res) => {
  const id = (await Review.countDocuments()) + 1;
  await Review.create({ ...req.body, id });
  res.json({ id });
});

const PORT = process.env.PORT || 3030;
app.listen(PORT, () => console.log(`Dealer service on :${PORT}`));
