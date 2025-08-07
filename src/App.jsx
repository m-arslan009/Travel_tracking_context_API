import "./App.css";
import Logo from "./Components/Logo";
import Stats from "./Components/Stats";
import PackingList from "./Components/PackingList";
import From from "./Components/From";
import { useEffect, useState } from "react";
import { TravelListContext } from "./contexts/TravelListContext.jsx";

function App() {
  const [items, setItems] = useState([]);
  const [packedItems, setPackedItems] = useState(0);

  function addItem(item) {
    setItems((prevItems) => [...prevItems, item]);
  }

  function clearList() {
    setItems([]);
  }

  function removeItem(itemId) {
    const updatedItemList = items.filter((item) => item.id !== itemId);
    setItems(updatedItemList);
  }

  function togglePacked(itemId) {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === itemId ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function sortItemsByPacked() {
    const packedItems = items.filter((item) => item.packed);
    const unpackedItems = items.filter((item) => !item.packed);
    return [...packedItems, ...unpackedItems];
  }

  function sortItemsByQuantity() {
    return [...items].sort((a, b) => a.quantity - b.quantity);
  }

  function sortItemsByUnpacked() {
    const unpackedItems = items.filter((item) => !item.packed);
    const packedItems = items.filter((item) => item.packed);
    return [...unpackedItems, ...packedItems];
  }

  useEffect(() => {
    const packedCount = items.filter((item) => item.packed).length;
    setPackedItems(packedCount);
  }, [items]);
  console.log(items);
  return (
    <TravelListContext.Provider
      value={{
        addItem,
        itemId: items.length + 1,
        items,
        clearList,
        removeItem,
        togglePacked,
        sortItemsByPacked,
        sortItemsByQuantity,
        sortItemsByUnpacked,
        totalLen: items.length,
        packedItems,
      }}
    >
      <Logo />
      <From />
      <PackingList />
      <Stats />
    </TravelListContext.Provider>
  );
}

export default App;
