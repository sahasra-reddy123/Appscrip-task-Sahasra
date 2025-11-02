import React from "react";

function Filters() {
  return (
    <aside className="filters">
      <h3>Filters</h3>
      <label><input type="checkbox" /> Men</label><br />
      <label><input type="checkbox" /> Women</label><br />
      <label><input type="checkbox" /> Kids</label><br />
      <div className="price-filter">
        <p>Price Range</p>
        <input type="range" min="0" max="2000" />
      </div>
    </aside>
  );
}

export default Filters;
