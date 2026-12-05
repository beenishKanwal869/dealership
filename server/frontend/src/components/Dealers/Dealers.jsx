import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

const Dealers = () => {
  const [all, setAll] = useState([]);
  const [dealers, setDealers] = useState([]);
  const [params, setParams] = useSearchParams();
  const state = params.get("state") || "All";
  const user = sessionStorage.getItem("username");

  useEffect(() => {
    fetch("/djangoapp/get_dealers").then((r) => r.json()).then((j) => setAll(j.dealers));
  }, []);
  useEffect(() => {
    const url = state === "All" ? "/djangoapp/get_dealers" : `/djangoapp/get_dealers/${state}`;
    fetch(url).then((r) => r.json()).then((j) => setDealers(j.dealers));
  }, [state]);

  const states = [...new Set(all.map((d) => d.state))].sort();
  const pick = (e) => setParams(e.target.value === "All" ? {} : { state: e.target.value });

  return (
    <>
      <h1>Dealerships</h1>
      <label>State{" "}
        <select value={state} onChange={pick}>
          <option>All</option>
          {states.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <table>
        <thead><tr><th>ID</th><th>Dealer Name</th><th>City</th><th>Address</th><th>State</th>{user && <th>Review Dealer</th>}</tr></thead>
        <tbody>
          {dealers.map((d) => (
            <tr key={d.id}>
              <td>{d.id}</td>
              <td><Link to={`/dealer/${d.id}`}>{d.full_name}</Link></td>
              <td>{d.city}</td><td>{d.address}</td><td>{d.state}</td>
              {user && <td><Link to={`/postreview/${d.id}`}>Review Dealer</Link></td>}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Dealers;
