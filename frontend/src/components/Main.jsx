import Button from "./Button";

const Main = () => {
  return (
    <>
      <div className="container">
        <div className="p-5 text-center bg-light-dark rounded">
          <h1 className="text-light">Stock Predictor</h1>
          <p className="text-light lead">
            Stock Predictor utilizes a neural network model to forecast stock
            prices by analyzing 100- and 200-day moving averages.
          </p>
          <Button text="Login" class="btn-outline-info" url="Login" />
        </div>
      </div>
    </>
  );
};

export default Main;
