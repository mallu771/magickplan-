import React from "react";

export default function PlanCard({ plan, selectedPlan, setSelectedPlan }) {
  return (
    <div
      className={`form-check border rounded p-3 mb-2 ${
        selectedPlan === plan.name ? "border-success shadow-sm" : ""
      }`}
    >
      <input
        className="check-input"
        type="radio"
        name="plan"
        id={plan.name}
        value={plan.name}
        checked={selectedPlan === plan.name}
        onChange={(e) => setSelectedPlan(e.target.value)}
      />
      <label className="form-check-label w-100" htmlFor={plan.name}>
        <div className="d-flex justify-content-between">
          <div>
            <strong>{plan.name}</strong>
            <p className="mb-0 small text-muted">{plan.desc}</p>
          </div>
          <div>
            <span className="fw-bold">${plan.price}/mo.</span>
          </div>
        </div>
      </label>
    </div>
  );
}
