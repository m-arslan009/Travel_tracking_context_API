import { TravelListContext } from "../App";
import { useContext } from "react";

export default function Stats() {
  const { totalLen, packedItems } = useContext(TravelListContext);

  const percentage = (totalLen ? (packedItems / totalLen) * 100 : 0).toFixed(0);
  return (
    <footer className="Stats">
      <em>
        <h3>
          💼 You have {totalLen} items on your list, and you alread packed{" "}
          {packedItems}({percentage}%)
        </h3>
      </em>
    </footer>
  );
}
