import React, { useState } from "react";
import "./index.css";

const Login = ({ onNext }) => {
  const [mobile, setMobile] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mobile.length === 10) {
      onNext();
    } else {
      alert("Please enter a valid 10-digit mobile number");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="tel"
          placeholder="Enter Mobile Number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          maxLength={10}
        />
        <button type="submit">Get OTP</button>
      </form>
    </div>
  );
};

export default Login;
