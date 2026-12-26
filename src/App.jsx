import { useState } from "react";

const App = () => {
  const [counter, setCounter] = useState(0);

  const increaseByOne = () => setCounter(counter + 1);
  const resetCouter = () => setCounter(0);

  return (
    <>
      <div>{counter}</div>
      <button onClick={increaseByOne()}>plus</button>
      <button onClick={resetCouter()}>reset</button>
    </>
  );
};

export default App;
