import React from "react";

function Content() {
  const services = ["Web Development", "App Development", "UI Design"];

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Our Services</h2>
      <div className="row">
        {services.map((item, index) => (
          <div className="col-md-4" key={index}>
            <div className="card p-3 shadow-sm">
              <h5>{item}</h5>
              <p>We provide high quality {item} solutions.</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Content;
