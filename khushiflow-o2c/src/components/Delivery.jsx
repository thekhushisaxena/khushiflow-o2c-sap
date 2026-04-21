export default function Delivery({ salesOrder, onSubmit }) {
  const product = salesOrder.quotation.inquiry.product;
  const qty = salesOrder.quotation.inquiry.quantity;
  const cogs = Math.round(salesOrder.quotation.totalValue * 0.55);

  const handleCreate = () => {
    const delivery = {
      docNumber: "DEL-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      salesOrder,
      pickingStatus: "Completed — License Keys Allocated",
      movementType: "601",
      status: "Provisioned & Goods Issued",
      sapTables: "LIKP (header), LIPS (items), MARD (license pool reduced)",
    };
    onSubmit(delivery);
  };

  const row = (label, value, mono = false) => (
    <div className="flex justify-between py-2" style={{ borderBottom: "1px solid #1e2d45", fontSize: "0.85rem" }}>
      <span style={{ color: "#64748b" }}>{label}</span>
      <strong style={{ color: mono ? "#00d4ff" : "#e2e8f0", fontFamily: mono ? "monospace" : "inherit" }}>{value}</strong>
    </div>
  );

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="rounded-2xl p-8" style={{ background: "#1a2235", border: "1px solid #1e2d45" }}>
        <div className="flex items-center gap-3 mb-6">
          <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#f59e0b22", color: "#f59e0b", fontFamily: "monospace" }}>
            T-Code: VL01N / VL02N
          </span>
          <h2 className="text-xl font-bold text-white">Step 4 — License Delivery & PGI</h2>
        </div>
        <p className="text-sm mb-5" style={{ color: "#64748b", lineHeight: "1.7" }}>
          Operations team creates Outbound Delivery (type LF), allocates license keys, and posts
          <strong style={{ color: "#f59e0b" }}> Post Goods Issue (PGI)</strong> — Movement Type 601.
          License inventory reduces in <strong style={{ color: "#f59e0b" }}>MARD</strong>. Ownership transfers to client.
        </p>

        <div className="rounded-xl p-4 mb-4" style={{ background: "#0a0e1a", border: "1px solid #1e2d45" }}>
          <div className="text-xs font-bold mb-3" style={{ color: "#f59e0b" }}>📦 Delivery Document Details</div>
          {row("Delivery Type", "LF (Outbound Delivery)")}
          {row("SAP Tables", "LIKP / LIPS", true)}
          {row("Product", product.name)}
          {row("Quantity Provisioned", `${qty} ${product.unit}s`)}
          {row("Picking Status", "✅ Completed — License Keys Allocated")}
          {row("PGI Movement Type", "601 — License Inventory → Client")}
        </div>

        <div className="rounded-xl p-3 mb-5 text-xs" style={{ background: "#00d4ff08", border: "1px solid #00d4ff22", color: "#94a3b8" }}>
          <strong style={{ color: "#00d4ff" }}>Accounting Entry (Auto-posted by SAP):</strong><br />
          Dr Cost of Goods Sold (COGS) — ₹{cogs.toLocaleString()}<br />
          Cr License Inventory Account — ₹{cogs.toLocaleString()}
        </div>

        <button onClick={handleCreate}
          className="w-full py-3 rounded-xl font-semibold"
          style={{ background: "#f59e0b", color: "#000" }}>
          Post Goods Issue (PGI) & Provision Licenses →
        </button>
      </div>
    </div>
  );
}