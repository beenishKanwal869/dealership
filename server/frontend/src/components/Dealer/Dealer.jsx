import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

const Dealer = () => {
  const { id } = useParams();
  const [dealer, setDealer] = useState(null);
  const [reviews, setReviews] = useState([]);
  const user = sessionStorage.getItem("username");

  useEffect(() => {
    fetch(`/djangoapp/dealer/${id}`).then((r) => r.json()).then((j) => setDealer(j.dealer));
    fetch(`/djangoapp/reviews/dealer/${id}`).then((r) => r.json()).then((j) => setReviews(j.reviews));
  }, [id]);

  if (!dealer) return <p>Loading dealer...</p>;
  return (
    <>
      <h1>{dealer.full_name}</h1>
      <p>{dealer.address}, {dealer.city}, {dealer.state}</p>
      {user && <p><Link to={`/postreview/${id}`}>Post a review</Link></p>}
      <h2>Reviews</h2>
      {reviews.length === 0 && <p>No reviews yet.</p>}
      {reviews.map((r) => (
        <div className="review" key={r.id}>
          <p>{r.review}</p>
          <p>{r.name} on {r.car_make} {r.car_model} <b className={r.sentiment}>({r.sentiment})</b></p>
        </div>
      ))}
    </>
  );
};

export default Dealer;
