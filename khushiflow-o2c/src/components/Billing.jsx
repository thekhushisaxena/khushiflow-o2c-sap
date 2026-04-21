export default function Billing({ delivery, onSubmit }) {
  const quotation = delivery.salesOrder.quotation;
  const product = quotation.inquiry.product;
  const cgst = Math.round(quotation.totalValue * 0.09);
  const sgst = cgst;
  const gst = cgst + sgst;
  const grandTotal = quotation.totalValue + gst;

  const handleCreate = () => {
    const billing = {
      docNumber: "BILL-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      dueDate: new Date(Date.now() + 30 * 86400000).toLocaleDateString("en-IN"),
      delivery,
      netValue: quotation.totalValue,
      gst,
      grandTotal,
      status: "Open (AR)",
      sapTables: "VBRK (header), VBRP (items), BKPF/BSEG/BSID (FI)",
    };
    onSubmit(billing);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="rounded-2xl p-8" style={{ background: "#1a2235", border: "1px solid #1e2d45" }}>
        <div className="flex items-center gap-3 mb-6">
          <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#0891b222", color: "#06b6d4", fontFamily: "monospace" }}>
            T-Code: VF01
          </span>
          <h2 className="text-xl font-bold text-white">Step 5 — Billing Document</h2>
        </div>
        <p className="text-sm mb-5" style={{ color: "#64748b", lineHeight: "1.7" }}>
          Billing creates Invoice (type F2) referencing delivery.
          SAP auto-posts: <strong style={{ color: "#06b6d4" }}>Dr Customer AR / Cr Revenue</strong>.
          Open item in <strong style={{ color: "#06b6d4" }}>BSID</strong>. SAC Code per GST for IT services.
        </p>

        {/* Invoice Box */}
        <div className="rounded-xl p-5 mb-4" style={{ background: "#fff", color: "#1e293b" }}>
          <div className="flex justify-between items-start mb-3">
            <div>
              <div className="font-extrabold text-base">Khushi IT Solutions Pvt. Ltd.</div>
              <div className="text-xs text-gray-500">GSTIN: 09AABCK1234F1ZX | CIN: U72900UP2024PTC123456<br />Plot 14, Sector 63, Noida, UP — 201301</div>
            </div>
            <div className="font-bold text-lg" style={{ color: "#00d4ff" }}>TAX INVOICE</div>
          </div>
          <hr className="mb-3" />
          {[
            ["Invoice Date", new Date().toLocaleDateString("en-IN")],
            ["Bill To", quotation.inquiry.customer.name],
            ["SAP Sales Order Ref", delivery.salesOrder.docNumber],
          ].map(([l, v]) => (
            <div key={l} className="flex justify-between text-sm py-1" style={{ borderBottom: "1px solid #f1f5f9" }}>
              <span className="text-gray-500">{l}</span><strong>{v}</strong>
            </div>
          ))}
          <hr className="my-3" />
          <div className="flex justify-between text-sm py-1">
            <span>
              <strong>{product.name}</strong><br />
              <span className="text-xs text-gray-400">SAC Code: {product.sac} | Qty: {quotation.inquiry.quantity} × ₹{quotation.unitPrice.toLocaleString()} (10% disc)</span>
            </span>
            <strong>₹{quotation.totalValue.toLocaleString()}</strong>
          </div>
          <hr className="my-3" />
          {[
            ["Net Value", `₹${quotation.totalValue.toLocaleString()}`],
            ["CGST @ 9%", `₹${cgst.toLocaleString()}`],
            ["SGST @ 9%", `₹${sgst.toLocaleString()}`],
          ].map(([l, v]) => (
            <div key={l} className="flex justify-between text-sm py-1"><span className="text-gray-500">{l}</span><span>{v}</span></div>
          ))}
          <div className="flex justify-between font-extrabold text-base mt-2 pt-2" style={{ borderTop: "2px solid #1e293b" }}>
            <span>Grand Total</span><span style={{ color: "#0891b2" }}>₹{grandTotal.toLocaleString()}</span>
          </div>
          <div className="text-xs text-red-600 mt-2 font-semibold">Due Date: {new Date(Date.now() + 30 * 86400000).toLocaleDateString("en-IN")} (Net 30)</div>
          <div className="text-xs text-gray-400 mt-1">E-Invoice under GST Rule 48(4) | IRP Ref: IRPKHUSHI{delivery.salesOrder.docNumber}</div>
        </div>

        <div className="rounded-xl p-3 mb-5 text-xs" style={{ background: "#06b6d415", border: "1px solid #06b6d444", color: "#94a3b8" }}>
          <strong style={{ color: "#06b6d4" }}>Auto Accounting Entry (SAP FI):</strong><br />
          Dr Customer Account AR (BSID): ₹{grandTotal.toLocaleString()}<br />
          Cr Revenue Account (VKOA config): ₹{quotation.totalValue.toLocaleString()}<br />
          Cr GST Payable (CGST+SGST): ₹{gst.toLocaleString()}
        </div>

        <button onClick={handleCreate}
          className="w-full py-3 rounded-xl font-semibold"
          style={{ background: "#0891b2", color: "#fff" }}>
          Release Billing Document to Accounting →
        </button>
      </div>
    </div>
  );
}