import { useState } from "react";

const Display = ({ counter }) => {
  return (
    <>
      <div>{counter}</div>
    </>
  );
};
const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;

const App = () => {
  const [counter, setCounter] = useState(0);

  const increaseByOne = () => setCounter(counter + 1);
  const resetCouter = () => setCounter(0);
  const decreaseByOne = () => setCounter(counter - 1);

  return (
    <>
      <Display counter={counter} />

      <Button onClick={increaseByOne} text="Plus" />

      <Button onClick={resetCouter} text="reset counter" />

      <Button onClick={decreaseByOne} text="minus" />
    </>
  );
};

export default App;
