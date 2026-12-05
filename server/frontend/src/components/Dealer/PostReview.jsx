import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const PostReview = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = sessionStorage.getItem("username");
  const [dealer, setDealer] = useState(null);
  const [cars, setCars] = useState([]);
  const [f, setF] = useState({ review: "", date: "", year: "2023", car: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  useEffect(() => {
    fetch(`/djangoapp/dealer/${id}`).then((r) => r.json()).then((j) => setDealer(j.dealer));
    fetch("/djangoapp/get_cars").then((r) => r.json()).then((j) => setCars(j.CarModels));
  }, [id]);

  const submit = async (e) => {
    e.preventDefault();
    const [car_make, car_model] = f.car.split("|");
    await fetch("/djangoapp/add_review", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: user, dealership: Number(id), review: f.review,
        purchase_date: f.date, car_make, car_model, car_year: Number(f.year) }),
    });
    navigate(`/dealer/${id}`);
  };

  if (!user) return <p>Login to post a review.</p>;
  return (
    <form className="stack" onSubmit={submit}>
      <h1>{dealer ? dealer.full_name : "Dealer"}</h1>
      <textarea rows="5" placeholder="Write your review" value={f.review} onChange={set("review")} required />
      <label>Purchase date <input type="date" value={f.date} onChange={set("date")} required /></label>
      <select value={f.car} onChange={set("car")} required>
        <option value="">Choose car make and model</option>
        {cars.map((c) => <option key={c.CarMake + c.CarModel} value={`${c.CarMake}|${c.CarModel}`}>{c.CarMake} {c.CarModel}</option>)}
      </select>
      <label>Car year <input type="number" min="2015" max="2026" value={f.year} onChange={set("year")} required /></label>
      <button className="primary" type="submit">Post review</button>
    </form>
  );
};

export default PostReview;
