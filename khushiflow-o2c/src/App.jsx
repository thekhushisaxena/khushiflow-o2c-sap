import { useState } from "react";
import { initialState } from "./data/initialData";
import Navbar from "./components/Navbar";
import Dashboard from "./components/Dashboard";
import SalesInquiry from "./components/SalesInquiry";
import Quotation from "./components/Quotation";
import SalesOrder from "./components/SalesOrder";
import Delivery from "./components/Delivery";
import Billing from "./components/Billing";
import Payment from "./components/Payment";
import DocumentFlow from "./components/DocumentFlow";

export default function App() {
  const [state, setState] = useState(initialState);
  const [view, setView] = useState("dashboard");

  const currentStepIndex = ["inquiry", "quotation", "salesorder", "delivery", "billing", "payment"].indexOf(view);

  const handleInquirySubmit = (inquiry) => {
    setState(s => ({ ...s, inquiry, documentFlow: [...s.documentFlow, { step: "Inquiry", doc: inquiry.docNumber }] }));
    setView("quotation");
  };
  const handleQuotationSubmit = (quotation) => {
    setState(s => ({ ...s, quotation, documentFlow: [...s.documentFlow, { step: "Quotation", doc: quotation.docNumber }] }));
    setView("salesorder");
  };
  const handleSalesOrderSubmit = (salesOrder) => {
    setState(s => ({ ...s, salesOrder, documentFlow: [...s.documentFlow, { step: "Sales Order", doc: salesOrder.docNumber }] }));
    setView("delivery");
  };
  const handleDeliverySubmit = (delivery) => {
    const productId = state.inquiry.product.id;
    setState(s => ({
      ...s, delivery,
      stock: { ...s.stock, [productId]: s.stock[productId] - s.inquiry.quantity },
      documentFlow: [...s.documentFlow, { step: "Delivery", doc: delivery.docNumber }]
    }));
    setView("billing");
  };
  const handleBillingSubmit = (billing) => {
    setState(s => ({ ...s, billing, documentFlow: [...s.documentFlow, { step: "Billing", doc: billing.docNumber }] }));
    setView("payment");
  };
  const handlePaymentSubmit = (payment) => {
    setState(s => ({ ...s, payment, documentFlow: [...s.documentFlow, { step: "Payment", doc: payment.docNumber }] }));
    setView("complete");
  };
  const handleReset = () => { setState(initialState); setView("dashboard"); };

  const tabs = [
    ["dashboard", "🏠 Dashboard"], ["inquiry", "1. Inquiry"], ["quotation", "2. Quotation"],
    ["salesorder", "3. Sales Order"], ["delivery", "4. Delivery"], ["billing", "5. Billing"], ["payment", "6. Payment"],
  ];

  return (
    <div className="min-h-screen" style={{ background: "#0a0e1a" }}>
      <Navbar currentStep={Math.max(currentStepIndex, 0)} />

      {/* Tab bar */}
      <div className="flex gap-2 p-4 overflow-x-auto" style={{ borderBottom: "1px solid #1e2d45" }}>
        {tabs.map(([v, label]) => (
          <button key={v} onClick={() => setView(v)}
            className="px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-all"
            style={{
              background: view === v ? "#00d4ff" : "#1a2235",
              color: view === v ? "#000" : "#64748b",
              border: view === v ? "none" : "1px solid #1e2d45",
              fontFamily: "monospace"
            }}>
            {label}
          </button>
        ))}
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
          <div className="lg:col-span-2 py-4">
            {view === "dashboard" && <Dashboard state={state} onStart={() => setView("inquiry")} onReset={handleReset} />}
            {view === "inquiry" && <SalesInquiry onSubmit={handleInquirySubmit} />}
            {view === "quotation" && (state.inquiry
              ? <Quotation inquiry={state.inquiry} onSubmit={handleQuotationSubmit} />
              : <div className="p-8 text-center" style={{ color: "#64748b" }}>Please complete Step 1 (Inquiry) first.</div>
            )}
            {view === "salesorder" && (state.quotation
              ? <SalesOrder quotation={state.quotation} stock={state.stock} onSubmit={handleSalesOrderSubmit} />
              : <div className="p-8 text-center" style={{ color: "#64748b" }}>Please complete Quotation first.</div>
            )}
            {view === "delivery" && (state.salesOrder
              ? <Delivery salesOrder={state.salesOrder} onSubmit={handleDeliverySubmit} />
              : <div className="p-8 text-center" style={{ color: "#64748b" }}>Please complete Sales Order first.</div>
            )}
            {view === "billing" && (state.delivery
              ? <Billing delivery={state.delivery} onSubmit={handleBillingSubmit} />
              : <div className="p-8 text-center" style={{ color: "#64748b" }}>Please complete Delivery first.</div>
            )}
            {view === "payment" && (state.billing
              ? <Payment billing={state.billing} onSubmit={handlePaymentSubmit} />
              : <div className="p-8 text-center" style={{ color: "#64748b" }}>Please complete Billing first.</div>
            )}
            {view === "complete" && (
              <div className="max-w-2xl mx-auto p-6">
                <div className="rounded-2xl p-8 text-center" style={{ background: "#10b98115", border: "2px solid #10b98144" }}>
                  <div className="text-5xl mb-4">🎉</div>
                  <h2 className="text-2xl font-extrabold mb-2" style={{ color: "#10b981" }}>O2C Cycle Complete!</h2>
                  <p className="text-sm mb-5" style={{ color: "#64748b" }}>
                    Full SAP O2C document chain executed. VBAK → LIKP → VBRK → BSAD. All items cleared.
                  </p>
                  <button onClick={handleReset}
                    className="px-6 py-2 rounded-xl font-semibold"
                    style={{ background: "#10b981", color: "#000" }}>
                    Start New O2C Cycle
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1 py-4" style={{ borderLeft: "1px solid #1e2d45" }}>
            <DocumentFlow state={state} />
          </div>
        </div>
      </div>
    </div>
  );
}