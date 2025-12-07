import express from "express";
import axios from "axios";
const app = express();
const PORT = 3001;
const ERPNEXT_URL = "http://localhost:3001/api/resource/Company";

// middleware needed to Parse JSON
// this tells express to automatically parse incoming JSON data from requests
// without this req.body would be undefined
app.use(express.json());
function mapWooToERP(wooData) {
  //   console.log("BILLINGMOFO:",wooData.billing);
  const orderId = wooData.id.toString();
  const amount = parseFloat(wooData.total);
  const currency = wooData.currency;
  const purchaseDate = wooData.date_created;
  const firstName = wooData.billing.first_name;
  const lastName = wooData.billing.last_name;
  const email = wooData.billing.email;
  const phone = wooData.billing.phone;
  const address = wooData.billing.address_1;
  const city = wooData.billing.city;
  const state = wooData.billing.state;
  const postalCode = wooData.billing.postcode;
  const country = wooData.billing.country;
  const planData = wooData.meta_data.find((item) => item.key === "plan_name");
  const plan = planData.value;
  const customerName =
    wooData.billing.first_name + " " + wooData.billing.last_name;
  const companyName = wooData.billing.first_name + " Enterprise";
  return {
    doctype: "Company",
    company_name: companyName,
    company_email: email,
    customer_name: customerName,
    customer_phone: phone,
    subscription_plan: plan,
    subscription_amount: amount,
    currency: currency,
    address_line_1: address,
    city: city,
    state: state,
    postal_code: postalCode,
    country_code: country,
    order_id: orderId,
    purchase_date: purchaseDate,
  };
}
//creating a webhook POST route
app.post("/webhook/woocommerce", async (req, res) => {
  console.log("\nstep 1: webhook received from woocommerce");
  console.log("incoming woocommerce data:", req.body);

  console.log("\nstep 2: transforming data using mapWooToERP");
  // transform woocommerce data to erpnext format
  const erpData = mapWooToERP(req.body);
  console.log("transformed erpnext data:", erpData);

  console.log("\nstep 3: sending data to erpnext via axios");
  // send transformed data to erpnext
  try {
    const response = await axios.post(ERPNEXT_URL, erpData);
    console.log("erpnext response received successfully");
    console.log("erpnext response data:", response.data);
  } catch (error) {
    console.log("error sending data to erpnext:", error.message);
  }

  console.log("\nstep 4: sending response back to woocommerce");
  //sending response back to woocommerce
  res.status(200).json({
    success: true,
    message: "webhook received successfully",
  });
  console.log(
    "response sent back to woocommerce[YOU CAN CHECK IT ON POSTMAN APP]\n"
  );
});

// mock erpnext api endpoint (simulates real erpnext for testing)
app.post("/api/resource/Company", (req, res) => {
  console.log(
    "\n---------- mock erpnext: received company creation request ----------"
  );
  console.log("company data received:", req.body);

  // simulate successful company creation in erpnext
  const mockResponse = {
    success: true,
    message: "Company created successfully in ERPNext",
    data: {
      name: req.body.company_name || "Unknown Company",
      company_id: "COMP-2025-" + Math.floor(Math.random() * 1000),
      customer_name: req.body.customer_name,
      status: "active",
      created_at: new Date().toISOString(),
    },
  };

  console.log("mock erpnext: sending success response back");
  console.log("response:", mockResponse);

  res.status(201).json(mockResponse);
});

//using GET method just for testing in
//browser('http://localhost:3001/webhook/woocommerce', /webhook/woocommerce endpoint)
app.get("/webhook/woocommerce", (req, res) => {
  res.json({
    message: "woocommerce -> erpnext integration server",
    status: "server is running",
    webhook_endpoint: "/webhook/woocommerce (POST only)",
  });
});

//using GET method just for testing in browser('http://localhost:3001', / endpoint)
app.get("/", (req, res) => {
  res.json({
    message: "woocommerce -> erpnext integration server",
    status: "server is running",
    // webhook_endpoint: '/webhook/woocommerce (POST only)'
  });
});

//now starting the server
app.listen(PORT, () => {
  console.log(`server is running on http://localhost:${PORT}`);
  console.log(`webhook URL: http://localhost:${PORT}/webhook/woocommerce`);
  console.log(
    `Mock ERPNext URL: http://localhost:${PORT}/api/resource/Company`
  );
});
