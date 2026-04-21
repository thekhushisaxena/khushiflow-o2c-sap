export const products = [
  { id: "PROD001", name: "SAP ERP License (Enterprise)", price: 250000, stock: 500, unit: "User License", sac: "998314" },
  { id: "PROD002", name: "SAP S/4HANA Cloud Subscription", price: 180000, stock: 300, unit: "Annual Sub", sac: "998315" },
  { id: "PROD003", name: "SAP BTP (Business Tech Platform)", price: 95000, stock: 200, unit: "Credit Pack", sac: "998316" },
  { id: "PROD004", name: "SAP SuccessFactors HCM Suite", price: 120000, stock: 400, unit: "User/Year", sac: "998317" },
];

export const customers = [
  { id: "CUST001", name: "Infosys BPM Ltd.", creditLimit: 5000000, outstanding: 800000 },
  { id: "CUST002", name: "Wipro Technologies", creditLimit: 8000000, outstanding: 7800000 },
  { id: "CUST003", name: "HCL Tech Pvt. Ltd.", creditLimit: 6000000, outstanding: 500000 },
];

export const initialState = {
  inquiry: null,
  quotation: null,
  salesOrder: null,
  delivery: null,
  billing: null,
  payment: null,
  documentFlow: [],
  stock: {
    PROD001: 500,
    PROD002: 300,
    PROD003: 200,
    PROD004: 400,
  },
};