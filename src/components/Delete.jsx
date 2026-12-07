import { useState } from "react";

export default function Delete() {
  const [myDelete, setMyDelete] = useState(false);

  return (
    <div>
      {myDelete && (
        <div data-testid="alert" id="alert">
          <h2>Are you sure?</h2>
          <p>These changes can't be reverted!</p>
          <button onClick={() => setMyDelete(false)}>Proceed</button>
        </div>
      )}
      <button onClick={() => setMyDelete(true)}>Delete</button>
    </div>
  );
}
