import React, { useState, useEffect, useContext } from "react";
import "../App.css";
import { TravelListContext } from "../contexts/TravelListContext.jsx";

export default function From() {
  const { addItem, itemId } = useContext(TravelListContext);
  const [itemDetails, setItemDetails] = useState({
    id: itemId,
    name: "",
    packed: false,
    quantity: 1,
  });

  // Update id if itemId prop changes
  useEffect(() => {
    setItemDetails((prev) => ({
      ...prev,
      id: itemId,
    }));
  }, [itemId]);

  function handleChange(event) {
    setItemDetails((prevDetail) => ({
      ...prevDetail,
      name: event.target.value,
    }));
  }

  function handleSelect(event) {
    setItemDetails((prevDetail) => ({
      ...prevDetail,
      quantity: Number(event.target.value),
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!itemDetails.name.trim()) {
      alert("Please enter an item name");
      return;
    }
    addItem(itemDetails);
    setItemDetails({
      id: itemId,
      name: "",
      packed: false,
      quantity: 1,
    });
  }

  return (
    <div className="from-div">
      <h3>What do you need for your 😍 trip?</h3>
      <form onSubmit={handleSubmit}>
        <select
          className="option-div"
          onChange={handleSelect}
          value={itemDetails.quantity}
        >
          {/* shortest method to add multiple option in one line */}
          {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
            <option key={num} value={num}>
              {num}
            </option>
          ))}
        </select>
        <input
          type="text"
          placeholder="item..."
          onChange={handleChange}
          value={itemDetails.name}
        />
        <button className="add-button" type="submit">
          ADD
        </button>
      </form>
    </div>
  );
}
