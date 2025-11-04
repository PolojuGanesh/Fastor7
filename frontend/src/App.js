import React, { useState } from "react";
import Login from "./components/Login";
import OTP from "./components/Otp";
import RestaurantList from "./components/RestaurantList";
import RestaurantDetail from "./components/RestaurantDetail";
import "./App.css";

const App = () => {
  const [step, setStep] = useState("login");
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);

  return (
    <div className="app-container">
      {step === "login" && <Login onNext={() => setStep("otp")} />}
      {step === "otp" && <OTP onVerify={() => setStep("list")} />}
      {step === "list" && (
        <RestaurantList
          onSelect={(restaurant) => {
            setSelectedRestaurant(restaurant);
            setStep("detail");
          }}
        />
      )}
      {step === "detail" && (
        <RestaurantDetail
          restaurant={selectedRestaurant}
          onBack={() => setStep("list")}
        />
      )}
    </div>
  );
};

export default App;
