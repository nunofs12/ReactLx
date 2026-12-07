import { useState } from "react";

export default function Discount() {
  const [myDiscount, setmyDiscount] = useState(100);

  function handleClick() {
    setmyDiscount(75);
  }

  return (
    <div>
      <p data-testid="price">{myDiscount}€</p>
      <button onClick={handleClick}>Apply</button>
    </div>
  );
}
