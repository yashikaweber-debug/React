import { useState } from "react";
import ComponentA from "../ComponentA";
import ComponentB from "../ComponentB";

function App() {
  const [status, setStatus] = useState(false);

  function toggleStatus() {
    setStatus(!status);
  }

  return (
    <div>
      <button onClick={toggleStatus}>
        Toggle Status
      </button>

      {status ? <ComponentA /> : <ComponentB />}
    </div>
  );
}

export default App;
