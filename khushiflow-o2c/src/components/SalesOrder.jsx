export default function SalesOrder({ quotation, stock, onSubmit }) {
  const product = quotation.inquiry.product;
  const qty = quotation.inquiry.quantity;
  const availableStock = stock[product.id];
  const atpOk = availableStock >= qty;
  const customer = quotation.inquiry.customer;
  const creditOk = !quotation.creditExceeded;

  const handleConfirm = () => {
    if (!atpOk) {
      alert(`ATP Check Failed! Available License Seats: ${availableStock}, Required: ${qty}`);
      return;
    }
    const salesOrder = {
      docNumber: "SO-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      deliveryDate: new Date(Date.now() + 7 * 86400000).toLocaleDateString("en-IN"),
      quotation,
      status: creditOk ? "Open" : "Credit Block",
      creditBlocked: !creditOk,
      sapTables: "VBAK, VBAP, VBEP (Schedule Lines)",
    };
    onSubmit(salesOrder);
  };

  const checkBox = (ok, title, detail) => (
    <div className="rounded-xl p-4 mb-3" style={{
      background: ok ? "#10b98115" : "#ef444415",
      border: ok ? "1px solid #10b98144" : "1px solid #ef444444"
    }}>
      <div className="font-semibold text-sm mb-1" style={{ color: ok ? "#10b981" : "#ef4444" }}>
        {ok ? "✅" : "❌"} {title}
      </div>
      <div className="text-xs" style={{ color: "#64748b" }}>{detail}</div>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="rounded-2xl p-8" style={{ background: "#1a2235", border: "1px solid #1e2d45" }}>
        <div className="flex items-center gap-3 mb-6">
          <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#10b98122", color: "#10b981", fontFamily: "monospace" }}>
            T-Code: VA01
          </span>
          <h2 className="text-xl font-bold text-white">Step 3 — Sales Order</h2>
        </div>
        <p className="text-sm mb-5" style={{ color: "#64748b", lineHeight: "1.7" }}>
          Client confirms the quotation. SAP runs <strong style={{ color: "#10b981" }}>ATP Check</strong> (license seat availability)
          and <strong style={{ color: "#10b981" }}>Credit Limit Check</strong> before saving Sales Order type <strong style={{ color: "#10b981" }}>OR</strong>.
        </p>

        {checkBox(atpOk, "ATP Check (License Seat Availability)",
          `Required: ${qty} licenses | Available Seats (MARD): ${availableStock} | Result: ${atpOk ? "CONFIRMED" : "FAILED — Insufficient License Inventory"}`
        )}
        {checkBox(creditOk, "Credit Limit Check",
          `Limit: ₹${customer.creditLimit.toLocaleString()} | Outstanding: ₹${customer.outstanding.toLocaleString()} | This Order: ₹${quotation.totalValue.toLocaleString()} | Status: ${creditOk ? "OK" : "CREDIT BLOCK — Release via VKM3"}`
        )}

        <div className="rounded-xl p-4 text-sm mb-5" style={{ background: "#0a0e1a", border: "1px solid #1e2d45" }}>
          <div className="flex justify-between py-1" style={{ borderBottom: "1px solid #1e2d45" }}>
            <span style={{ color: "#64748b" }}>Order Type</span><strong style={{ color: "#e2e8f0" }}>OR (Standard Order)</strong>
          </div>
          <div className="flex justify-between py-1" style={{ borderBottom: "1px solid #1e2d45" }}>
            <span style={{ color: "#64748b" }}>Provisioning Date</span>
            <strong style={{ color: "#e2e8f0" }}>{new Date(Date.now() + 7 * 86400000).toLocaleDateString("en-IN")}</strong>
          </div>
          <div className="flex justify-between py-2">
            <span style={{ fontWeight: "700", color: "#e2e8f0" }}>Net Order Value</span>
            <strong style={{ color: "#00d4ff", fontSize: "1rem" }}>₹{quotation.totalValue.toLocaleString()}</strong>
          </div>
        </div>

        <button onClick={handleConfirm} disabled={!atpOk}
          className="w-full py-3 rounded-xl font-semibold"
          style={{ background: atpOk ? "#10b981" : "#1e2d45", color: atpOk ? "#000" : "#64748b", cursor: atpOk ? "pointer" : "not-allowed" }}>
          {atpOk ? "Confirm Sales Order →" : "Cannot Proceed — ATP Check Failed"}
        </button>
      </div>
    </div>
  );
}