export default function Quotation({ inquiry, onSubmit }) {
  const validityDays = 30;
  const discount = 10;
  const discountedPrice = inquiry.product.price * (1 - discount / 100);
  const totalValue = discountedPrice * inquiry.quantity;
  const creditExceeded = inquiry.customer.outstanding + totalValue > inquiry.customer.creditLimit;

  const handleApprove = () => {
    const quotation = {
      docNumber: "QT-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      validityDate: new Date(Date.now() + validityDays * 86400000).toLocaleDateString("en-IN"),
      inquiry,
      discountPercent: discount,
      unitPrice: discountedPrice,
      totalValue,
      creditExceeded,
      status: "Sent to Client",
      sapTable: "VBAK (Type: QT — Quotation)",
    };
    onSubmit(quotation);
  };

  const rowStyle = { display: "flex", justifyContent: "space-between", padding: "6px 0", fontSize: "0.875rem", borderBottom: "1px solid #1e2d45" };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="rounded-2xl p-8" style={{ background: "#1a2235", border: "1px solid #1e2d45" }}>
        <div className="flex items-center gap-3 mb-6">
          <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#7c3aed22", color: "#a78bfa", fontFamily: "monospace" }}>
            T-Code: VA21
          </span>
          <h2 className="text-xl font-bold text-white">Step 2 — Quotation</h2>
        </div>
        <p className="text-sm mb-5" style={{ color: "#64748b", lineHeight: "1.7" }}>
          Sales team prepares quotation with 10% volume discount, valid for {validityDays} days.
          Stored in <strong style={{ color: "#a78bfa" }}>VBAK/VBAP</strong> with reference to Inquiry via <strong style={{ color: "#a78bfa" }}>VBFA</strong>.
        </p>

        <div className="rounded-xl p-4 mb-4" style={{ background: "#0a0e1a", border: "1px solid #1e2d45" }}>
          <div style={rowStyle}><span style={{ color: "#64748b" }}>Client</span><strong style={{ color: "#e2e8f0" }}>{inquiry.customer.name}</strong></div>
          <div style={rowStyle}><span style={{ color: "#64748b" }}>Product</span><strong style={{ color: "#e2e8f0" }}>{inquiry.product.name}</strong></div>
          <div style={rowStyle}><span style={{ color: "#64748b" }}>Quantity</span><strong style={{ color: "#e2e8f0" }}>{inquiry.quantity} {inquiry.product.unit}s</strong></div>
          <div style={rowStyle}><span style={{ color: "#64748b" }}>Original Price</span><strong style={{ color: "#e2e8f0" }}>₹{inquiry.product.price.toLocaleString()}/{inquiry.product.unit}</strong></div>
          <div style={rowStyle}><span style={{ color: "#64748b" }}>Volume Discount</span><strong style={{ color: "#10b981" }}>{discount}%</strong></div>
          <div style={rowStyle}><span style={{ color: "#64748b" }}>Quoted Price/Unit</span><strong style={{ color: "#e2e8f0" }}>₹{discountedPrice.toLocaleString()}</strong></div>
          <div style={{ ...rowStyle, borderBottom: "none", paddingTop: "10px" }}>
            <span style={{ fontWeight: "700", color: "#e2e8f0" }}>Total Quotation Value</span>
            <strong style={{ color: "#00d4ff", fontSize: "1rem" }}>₹{totalValue.toLocaleString()}</strong>
          </div>
        </div>

        <div className="rounded-xl p-3 mb-5 text-xs" style={{
          background: creditExceeded ? "#f59e0b15" : "#10b98115",
          border: creditExceeded ? "1px solid #f59e0b44" : "1px solid #10b98144",
          color: creditExceeded ? "#f59e0b" : "#10b981"
        }}>
          {creditExceeded
            ? `⚠️ Credit Check: Outstanding ₹${inquiry.customer.outstanding.toLocaleString()} + Order ₹${totalValue.toLocaleString()} > Limit ₹${inquiry.customer.creditLimit.toLocaleString()} — CREDIT LIMIT WILL BE EXCEEDED`
            : `✅ Credit Check Passed: Outstanding ₹${inquiry.customer.outstanding.toLocaleString()} + Order ₹${totalValue.toLocaleString()} < Limit ₹${inquiry.customer.creditLimit.toLocaleString()}`
          }
        </div>

        <button onClick={handleApprove}
          className="w-full py-3 rounded-xl font-semibold"
          style={{ background: "#7c3aed", color: "#fff" }}>
          Approve & Send Quotation →
        </button>
      </div>
    </div>
  );
}