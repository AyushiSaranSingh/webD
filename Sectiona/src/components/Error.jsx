import React from "react";
import { useNavigate } from "react-router-dom";

const error = () => {
  const navigate = useNavigate();
  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center"
      style={{ height: "80vh" }}
    >
      <h2 className="text-danger">404 Error: Page not found!</h2>
      <button className="btn btn-success" onClick={() => navigate("/")}>
        Go to Home
      </button>
    </div>
  );
};

export default error;