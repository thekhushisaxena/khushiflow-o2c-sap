import { useState } from "react";
import { customers, products } from "../data/initialData";

const inputStyle = {
  width: "100%",
  background: "#0a0e1a",
  border: "1px solid #1e2d45",
  borderRadius: "10px",
  padding: "10px 14px",
  color: "#e2e8f0",
  fontSize: "0.875rem",
  outline: "none",
};

export default function SalesInquiry({ onSubmit }) {
  const [form, setForm] = useState({ customerId: "", productId: "", quantity: "" });

  const handleSubmit = () => {
    if (!form.customerId || !form.productId || !form.quantity) {
      alert("Please fill all fields.");
      return;
    }
    const customer = customers.find(c => c.id === form.customerId);
    const product = products.find(p => p.id === form.productId);
    const inquiryDoc = {
      docNumber: "INQ-" + Math.floor(Math.random() * 90000 + 10000),
      date: new Date().toLocaleDateString("en-IN"),
      customer,
      product,
      quantity: parseInt(form.quantity),
      status: "Open",
      sapTable: "VBAK (Type: IN — Inquiry)",
    };
    onSubmit(inquiryDoc);
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="rounded-2xl p-8" style={{ background: "#1a2235", border: "1px solid #1e2d45" }}>
        <div className="flex items-center gap-3 mb-6">
          <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#00d4ff22", color: "#00d4ff", fontFamily: "monospace" }}>
            T-Code: VA11
          </span>
          <h2 className="text-xl font-bold text-white">Step 1 — Sales Inquiry</h2>
        </div>
        <p className="text-sm mb-6" style={{ color: "#64748b", lineHeight: "1.7" }}>
          Client submits an inquiry for IT products/licenses. SAP stores this in table <strong style={{ color: "#00d4ff" }}>VBAK</strong> (header)
          and <strong style={{ color: "#00d4ff" }}>VBAP</strong> (line items) with document type <strong style={{ color: "#00d4ff" }}>IN</strong>.
        </p>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "#94a3b8" }}>Select Client</label>
            <select style={inputStyle} value={form.customerId}
              onChange={e => setForm({ ...form, customerId: e.target.value })}>
              <option value="">-- Choose Client --</option>
              {customers.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} (Credit Limit: ₹{c.creditLimit.toLocaleString()})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "#94a3b8" }}>Select SAP Product / License</label>
            <select style={inputStyle} value={form.productId}
              onChange={e => setForm({ ...form, productId: e.target.value })}>
              <option value="">-- Choose Product --</option>
              {products.map(p => (
                <option key={p.id} value={p.id}>
                  {p.id} — {p.name} (₹{p.price.toLocaleString()}/{p.unit})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: "#94a3b8" }}>Quantity (Units / Licenses)</label>
            <input type="number" min="1" style={inputStyle}
              value={form.quantity}
              onChange={e => setForm({ ...form, quantity: e.target.value })}
              placeholder="e.g. 10" />
          </div>
        </div>

        <button onClick={handleSubmit}
          className="mt-6 w-full py-3 rounded-xl font-semibold transition-all"
          style={{ background: "#00d4ff", color: "#000" }}>
          Submit Inquiry →
        </button>
      </div>
    </div>
  );
}