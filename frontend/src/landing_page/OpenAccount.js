import React, { useState } from "react";
// import { api } from "../services/api";

function OpenAccount() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");

    try {
      // Simulate account opening
      await new Promise(resolve => setTimeout(resolve, 2000));
      setMessage("Account opening request submitted successfully! Our team will contact you soon.");
      setEmail("");
    } catch (error) {
      setMessage("Failed to submit request. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container p-5 mb-5">
      <div className="row text-center">
        <h1 className="mt-5">Open a Zerodha account</h1>
        <p>
          Modern platforms and apps, ₹0 investments, and flat ₹20 intraday and
          F&O trades.
        </p>
        
        <div className="col-md-6 offset-md-3">
          <form onSubmit={handleSubmit} className="mt-5">
            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button
              type="submit"
              className="p-2 btn btn-primary fs-5 mb-5"
              style={{ width: "100%" }}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Processing...
                </>
              ) : (
                "Sign Up Now"
              )}
            </button>
          </form>
          
          {message && (
            <div className={`alert ${message.includes("success") ? "alert-success" : "alert-danger"} mt-3`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OpenAccount;
