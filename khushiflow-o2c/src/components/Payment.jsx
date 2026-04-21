export default function Payment({ billing, onSubmit }) {
  const handleRecord = () => {
    const payment = {
      docNumber: "PAY-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      amount: billing.grandTotal,
      method: "RTGS",
      bank: "HDFC Bank — Current A/c",
      status: "Cleared",
      sapTables: "F-28 → BSID cleared to BSAD",
    };
    onSubmit(payment);
  };

  const row = (label, value, highlight = false) => (
    <div className="flex justify-between py-2" style={{ borderBottom: "1px solid #1e2d45", fontSize: "0.875rem" }}>
      <span style={{ color: "#64748b" }}>{label}</span>
      <strong style={{ color: highlight ? "#10b981" : "#e2e8f0" }}>{value}</strong>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="rounded-2xl p-8" style={{ background: "#1a2235", border: "1px solid #1e2d45" }}>
        <div className="flex items-center gap-3 mb-6">
          <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#10b98122", color: "#10b981", fontFamily: "monospace" }}>
            T-Code: F-28
          </span>
          <h2 className="text-xl font-bold text-white">Step 6 — Client Payment (RTGS)</h2>
        </div>
        <p className="text-sm mb-5" style={{ color: "#64748b", lineHeight: "1.7" }}>
          Client pays ₹{billing.grandTotal.toLocaleString()} via RTGS. Incoming payment posted using F-28.
          SAP clears open item from <strong style={{ color: "#10b981" }}>BSID → BSAD</strong>.
          O2C cycle is now complete. Full chain traceable via <strong style={{ color: "#10b981" }}>VBFA</strong>.
        </p>

        <div className="rounded-xl p-4 mb-4" style={{ background: "#0a0e1a", border: "1px solid #10b98144" }}>
          {row("Client", billing.delivery.salesOrder.quotation.inquiry.customer.name)}
          {row("Invoice Ref", billing.docNumber)}
          {row("Payment Mode", "RTGS Bank Transfer")}
          {row("Bank", "HDFC Bank — Current A/c")}
          <div className="flex justify-between py-2" style={{ fontSize: "0.875rem" }}>
            <span style={{ fontWeight: "700", color: "#e2e8f0" }}>Amount Received</span>
            <strong style={{ color: "#10b981", fontSize: "1.1rem" }}>₹{billing.grandTotal.toLocaleString()}</strong>
          </div>
        </div>

        <div className="rounded-xl p-3 mb-5 text-xs" style={{ background: "#10b98115", border: "1px solid #10b98144", color: "#94a3b8" }}>
          <strong style={{ color: "#10b981" }}>Clearing Entry (F-28):</strong><br />
          Dr Customer Account (AR): ₹{billing.grandTotal.toLocaleString()} [BSID → BSAD]<br />
          Cr Bank Account (HDFC): ₹{billing.grandTotal.toLocaleString()}<br />
          → Open Item Cleared. O2C Cycle Complete ✅
        </div>

        <button onClick={handleRecord}
          className="w-full py-3 rounded-xl font-semibold"
          style={{ background: "#10b981", color: "#000" }}>
          Record RTGS Payment & Complete O2C ✅
        </button>
      </div>
    </div>
  );
}