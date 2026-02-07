import React from "react";

function Universe() {
  return (
    <div className="container mt-5">
      <div className="row text-center">
        <h1>The Zerodha Universe</h1>
        <p>
          Extend your trading and investment experience even further with our
          partner platforms
        </p>

        <div className="row mt-5">
          <div className="col-4 p-3">
            <div className="universe-item">
              <img 
                src="/media/smallcaseLogo.png" 
                alt="Smallcase Logo" 
                className="universe-logo"
              />
              <p>Thematic investment platform</p>
            </div>
          </div>
          <div className="col-4 p-3">
            <div className="universe-item">
              <img 
                src="/media/streakLogo.png" 
                alt="Streak Logo" 
                className="universe-logo"
              />
              <p>Algo trading platform</p>
            </div>
          </div>
          <div className="col-4 p-3">
            <div className="universe-item">
              <img 
                src="/media/sensibullLogo.png" 
                alt="Sensibull Logo" 
                className="universe-logo svg"
              />
              <p>Options trading platform</p>
            </div>
          </div>
          <div className="col-4 p-3">
            <div className="universe-item">
              <img 
                src="/media/zerodhaFundhouse.png" 
                alt="Zerodha Fundhouse Logo" 
                className="universe-logo"
              />
              <p>Asset management platform</p>
            </div>
          </div>
          <div className="col-4 p-3">
            <div className="universe-item">
              <img 
                src="/media/goldenpiLogo.png" 
                alt="Goldenpi Logo" 
                className="universe-logo"
              />
              <p>Bonds trading platform</p>
            </div>
          </div>
          <div className="col-4 p-3">
            <div className="universe-item">
              <img 
                src="/media/dittoLogo.png" 
                alt="Ditto Logo" 
                className="universe-logo"
              />
              <p>Insurance platform</p>
            </div>
          </div>
        </div>
        <button
          className="p-2 btn btn-primary fs-5 mb-5"
          style={{ width: "20%", margin: "0 auto" }}
        >
          Signup Now
        </button>
      </div>
    </div>
  );
}

export default Universe;
