import { useContext, useState } from "react";
import { TravelListContext } from "../App";

export default function PackingList() {
  const {
    items,
    clearList,
    removeItem,
    togglePacked,
    sortItemsByPacked,
    sortItemsByQuantity,
    sortItemsByUnpacked,
  } = useContext(TravelListContext);
  const [sortMethod, setSortMethod] = useState("input");

  function handleSort(event) {
    setSortMethod(event.target.value);
  }

  let displayItems = items;
  if (sortMethod === "packed") {
    displayItems = sortItemsByPacked();
  } else if (sortMethod === "Quantity") {
    displayItems = sortItemsByQuantity();
  } else if (sortMethod === "unpacked") {
    displayItems = sortItemsByUnpacked();
  }

  const itemList = displayItems.map((item) => (
    <div className="item" key={item.id}>
      <input
        type="checkbox"
        id={item.id}
        checked={item.packed}
        onChange={() => togglePacked(item.id)}
      />
      <label
        htmlFor={item.id}
        style={{ textDecoration: item.packed ? "line-through" : "none" }}
      >
        {`${item.quantity} ${item.name}`}
      </label>
      <button onClick={() => removeItem(item.id)}>❌</button>
    </div>
  ));

  return (
    <div className="List">
      <div className="recorded_items">{itemList}</div>
      <div className="order-btn">
        <select
          className="order"
          defaultValue=""
          value={sortMethod}
          id="orderSelect"
          onChange={handleSort}
        >
          <option value="">Select</option>
          <option value="packed">Packed</option>
          <option value="unpacked">Unpacked</option>
          <option value="Quantity">Quantity</option>
        </select>
        <button className="clear-btn" onClick={clearList}>
          Clear List
        </button>
      </div>
    </div>
  );
}
