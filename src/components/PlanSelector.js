import React, { useState } from "react";
import PlanCard from "./PlanCard";
import { Accordion } from "react-bootstrap";

export default function PlanSelector() {
  const [selectedPlan, setSelectedPlan] = useState("Starter");

  const plans = [
    { name: "Starter", price: 37, desc: "For the new marketer on a budget who just wants basic tracking." },
    { name: "Standard", price: 77, desc: "For the new marketer on a budget who just wants basic tracking." },
    { name: "Pro", price: 150, desc: "For the new marketer on a budget who just wants basic tracking." },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`You selected the ${selectedPlan} plan`);
  };

  return (
    <div className="card shadow p-4" style={{ maxWidth: "1200px", width: "100%" }}>
    {/* <img src="/logo192.png"   alt="Logo" style={{ width: "60px", height: "60px", marginRight: "15px" }} /> */}
     <h2 style={{ marginRight: "35px", marginBottom:"30px" }} >click<span style={{color:"green"}}>magick</span></h2>
      <div className="d-flex flex-column flex-md-row gap-4 m-4">
        <div className="flex-fill">
      <p className="text-success">WELCOME TO CLICKMAGICK, ANNAI</p>
      <h1 className="mb-4">Select your Magick plan</h1>
          <Accordion>
            <Accordion.Item eventKey="0">
              <Accordion.Header>
               So how does the 14-Day free trial work?
              </Accordion.Header>
              <Accordion.Body>
                You can use ClickMagick for free for up to 14 days, 
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="1">
              <Accordion.Header>
                Why do you need my credit card for the free trial?
              </Accordion.Header>
              <Accordion.Body>
                Same text here … You can cancel anytime before 14 days,
              </Accordion.Body>
            </Accordion.Item>

            <Accordion.Item eventKey="2">
              <Accordion.Header>
                How do I cancel if I’m not super impressed?
              </Accordion.Header>
              <Accordion.Body>
                Just go to your account settings and cancel with one click
              </Accordion.Body>
            </Accordion.Item>
          </Accordion>
        </div>

        <div className="flex-fill">
          <form onSubmit={handleSubmit}>
            {plans.map((plan) => (
              <PlanCard
                key={plan.name}
                plan={plan}
                selectedPlan={selectedPlan}
                setSelectedPlan={setSelectedPlan}
              />
            ))}
            <button type="submit" className="btn btn-success w-100 mt-3">
              Continue
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
