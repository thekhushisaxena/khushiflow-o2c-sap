export default function DocumentFlow({ state }) {
  const steps = [
    { key: "inquiry", label: "Sales Inquiry", type: "IN", tcode: "VA11", table: "VBAK" },
    { key: "quotation", label: "Quotation", type: "QT", tcode: "VA21", table: "VBAK" },
    { key: "salesOrder", label: "Sales Order", type: "OR", tcode: "VA01", table: "VBAK/VBAP" },
    { key: "delivery", label: "License Delivery (PGI)", type: "LF", tcode: "VL01N", table: "LIKP/LIPS" },
    { key: "billing", label: "Billing Document", type: "F2", tcode: "VF01", table: "VBRK/VBRP" },
    { key: "payment", label: "Incoming Payment", type: "DZ", tcode: "F-28", table: "BSAD" },
  ];

  return (
    <div className="p-4">
      <div className="rounded-2xl p-5 sticky top-20" style={{ background: "#111827", border: "1px solid #1e2d45" }}>
        <div className="text-xs font-bold mb-4 flex items-center gap-2" style={{ color: "#00d4ff", letterSpacing: "2px", fontFamily: "monospace" }}>
          ◈ DOCUMENT FLOW (VBFA)
        </div>
        <p className="text-xs mb-4" style={{ color: "#64748b" }}>Simulates Shift+F5 in SAP — complete O2C document chain</p>

        {steps.map((step, i) => {
          const doc = state[step.key];
          return (
            <div key={step.key} className="flex gap-3 mb-3">
              <div className="flex flex-col items-center">
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all"
                  style={{
                    background: doc ? "#10b981" : "#1a2235",
                    border: doc ? "2px solid #10b981" : "2px solid #1e2d45",
                    color: doc ? "#000" : "#64748b",
                    boxShadow: doc ? "0 0 8px #10b98166" : "none"
                  }}>
                  {doc ? "✓" : i + 1}
                </div>
                {i < steps.length - 1 && (
                  <div className="w-0.5 mt-1" style={{ height: "20px", background: doc ? "#10b981" : "#1e2d45" }} />
                )}
              </div>
              <div className="flex-1 rounded-xl p-3 mb-1"
                style={{
                  background: doc ? "#10b98110" : "#1a2235",
                  border: doc ? "1px solid #10b98133" : "1px solid #1e2d45"
                }}>
                <div className="text-xs font-semibold" style={{ color: doc ? "#e2e8f0" : "#64748b" }}>{step.label}</div>
                <div className="text-xs mt-0.5" style={{ color: "#475569", fontFamily: "monospace" }}>
                  {step.type} | {step.tcode} | {step.table}
                </div>
                {doc && (
                  <div className="text-xs mt-1 font-bold" style={{ color: "#00d4ff", fontFamily: "monospace" }}>
                    {doc.docNumber} · {doc.date}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}