function ProcessStep({ step }) {
  return (
    <div className="process-step">
      <div className="step-number">{step.number}</div>
      <h3 className="step-title">{step.title}</h3>
      <p className="step-description">{step.description}</p>
    </div>
  );
}

export default ProcessStep;