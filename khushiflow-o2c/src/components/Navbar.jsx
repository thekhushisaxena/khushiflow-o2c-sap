export default function Navbar({ currentStep }) {
  const steps = ["Inquiry", "Quotation", "Sales Order", "Delivery", "Billing", "Payment"];
  return (
    <nav style={{ background: "linear-gradient(135deg, #0d1526 0%, #111827 100%)", borderBottom: "1px solid #1e2d45" }}
      className="text-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between" style={{ height: "64px" }}>
        <div className="flex items-center gap-3">
          <div style={{ background: "linear-gradient(135deg, #00d4ff, #7c3aed)", borderRadius: "8px" }}
            className="w-9 h-9 flex items-center justify-center text-lg">💡</div>
          <div>
            <div className="font-bold text-white text-sm">Khushi IT Solutions Pvt. Ltd.</div>
            <div className="text-xs" style={{ color: "#64748b", fontFamily: "monospace" }}>SAP Order-to-Cash Simulation System</div>
          </div>
        </div>
        <div className="hidden md:flex gap-1">
          {steps.map((step, i) => (
            <span key={step} className="px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                background: i < currentStep ? "#10b98122" : i === currentStep ? "#00d4ff" : "transparent",
                color: i < currentStep ? "#10b981" : i === currentStep ? "#000" : "#64748b",
                border: i < currentStep ? "1px solid #10b98144" : i === currentStep ? "none" : "1px solid #1e2d45",
                fontFamily: "monospace"
              }}>
              {i + 1}. {step}
            </span>
          ))}
        </div>
      </div>
    </nav>
  );
}