




import { useState } from "react";
import "./App.css";
import Card from "./Card";

const itemsArray = [
  {
    id: 1,
    qn: "What is react",
    ans: "It is library for single page application.",
  },
  {
    id: 2,
    qn: "what is state",
    ans: "variable upon channging it rerender the UI",
  },
  {
    id: 3,
    qn: "What is prop",
    ans: "Read only varaible passed to child component",
  },
  { id: 4, qn: "What is redux", ans: "it is state management library" },
  {
    id: 5,
    qn: "What is Components",
    ans: "It is small piece of code that can be reused",
  },
  {
    id: 6,
    qn: "What is Parse",
    ans: "It convert one component to another componet to pass the value",
  },
];

function App() {
  const [selectedId, setSelectedId] = useState(null);

  function handleClick(id) {
    setSelectedId(id);
  }

  return (
    <div className="App">
      <div className="card-container">
        {itemsArray.map((item) => (
          <Card
            key={item.id}
            item={item}
            isSelected={item.id === selectedId}
            onClick={() => handleClick(item.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default App;








