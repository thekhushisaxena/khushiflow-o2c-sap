export default function Dashboard({ state, onStart, onReset }) {
  const completedSteps = [
    state.inquiry, state.quotation, state.salesOrder,
    state.delivery, state.billing, state.payment
  ].filter(Boolean).length;

  const steps = [
    { label: "Sales Inquiry", tcode: "VA11", icon: "🔍" },
    { label: "Quotation", tcode: "VA21", icon: "📄" },
    { label: "Sales Order", tcode: "VA01", icon: "📋" },
    { label: "License Delivery", tcode: "VL01N", icon: "📦" },
    { label: "Billing / Invoice", tcode: "VF01", icon: "🧾" },
    { label: "Payment (RTGS)", tcode: "F-28", icon: "💰" },
  ];

  const stateKeys = ["inquiry", "quotation", "salesOrder", "delivery", "billing", "payment"];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="rounded-2xl p-8 mb-6 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0d1f3c 0%, #1a1040 100%)", border: "1px solid #1e2d45" }}>
        <div className="text-xs font-semibold mb-2" style={{ color: "#00d4ff", letterSpacing: "3px", fontFamily: "monospace" }}>
          SAP SD MODULE — ORDER-TO-CASH
        </div>
        <h2 className="text-3xl font-extrabold text-white mb-2">KhushiFlow O2C Portal</h2>
        <p className="text-sm mb-6" style={{ color: "#64748b", maxWidth: "500px", lineHeight: "1.7" }}>
          Simulates the complete SAP Order-to-Cash cycle for an IT solutions company.
          Each step mirrors real SAP T-Codes: VA11 → VA21 → VA01 → VL01N → VF01 → F-28.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
          {steps.map(({ label, tcode, icon }, i) => (
            <div key={label} className="rounded-xl p-4 transition-all"
              style={{
                background: state[stateKeys[i]] ? "#10b98115" : "#1a2235",
                border: state[stateKeys[i]] ? "1px solid #10b98144" : "1px solid #1e2d45"
              }}>
              <div className="text-2xl mb-1">{state[stateKeys[i]] ? "✅" : icon}</div>
              <div className="text-sm font-semibold text-white">{label}</div>
              <div className="text-xs mt-1" style={{ color: "#64748b", fontFamily: "monospace" }}>{tcode}</div>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button onClick={onStart}
            className="px-6 py-2 rounded-xl font-semibold text-sm transition-all"
            style={{ background: "#00d4ff", color: "#000" }}>
            {completedSteps === 0 ? "▶ Start O2C Process" : "▶ Continue Process"}
          </button>
          {completedSteps > 0 && (
            <button onClick={onReset}
              className="px-6 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{ border: "1px solid #1e2d45", color: "#64748b" }}>
              🔄 Reset
            </button>
          )}
        </div>
      </div>

      {completedSteps === 6 && (
        <div className="rounded-2xl p-6 text-center" style={{ background: "#10b98115", border: "1px solid #10b98144" }}>
          <div className="text-4xl mb-2">🎉</div>
          <h3 className="text-xl font-bold" style={{ color: "#10b981" }}>O2C Cycle Complete!</h3>
          <p className="text-sm mt-1" style={{ color: "#64748b" }}>
            Full document chain: VBAK → VBAP → LIKP → VBRK → BSAD (simulated). All entries cleared.
          </p>
        </div>
      )}
    </div>
  );
}