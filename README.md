# WooCommerce to ERPNext Integration

![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)
![Express](https://img.shields.io/badge/Express-v5.2+-blue.svg)
![Axios](https://img.shields.io/badge/Axios-v1.7+-red.svg)
![License](https://img.shields.io/badge/License-MIT-yellow.svg)

A Node.js integration middleware that automatically creates a Company in ERPNext when a WooCommerce subscription is purchased.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [Technologies Used](#technologies-used)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

This project automates the process of creating companies in ERPNext when customers purchase subscriptions on WooCommerce. It acts as a middleware that:

1. Receives webhook notifications from WooCommerce
2. Transforms the order data to match ERPNext's schema
3. Sends the transformed data to ERPNext's API

**Use Case:** When a customer buys a subscription on your WooCommerce store, this integration automatically creates a corresponding company record in ERPNext, eliminating manual data entry and reducing errors.

---

## ✨ Features

- ✅ **Real-time Webhook Processing** - Instant data synchronization
- ✅ **Data Transformation** - Automatic mapping between WooCommerce and ERPNext schemas
- ✅ **Error Handling** - Robust try-catch blocks for network failures
- ✅ **Async Operations** - Non-blocking async/await implementation
- ✅ **Mock API Endpoint** - Built-in mock ERPNext for testing
- ✅ **Detailed Logging** - Step-by-step console logs for debugging
- ✅ **Clean Code** - ES6 modules, modern JavaScript
- ✅ **Production Ready** - Proper status codes, error responses

---

## 🏗️ Architecture

```
┌─────────────┐         ┌──────────────────┐         ┌─────────────┐
│             │ Webhook │                  │  Axios  │             │
│ WooCommerce │ ──────> │  Node.js Server  │ ──────> │  ERPNext    │
│             │  POST   │  (This Project)  │  POST   │             │
└─────────────┘         └──────────────────┘         └─────────────┘
                               │
                               │ mapWooToERP()
                               │ Data Transformation
                               ▼
                        Transformed Data
```

**Flow:**

1. Customer purchases subscription on WooCommerce
2. WooCommerce sends webhook (POST) with order data
3. Server receives webhook at `/webhook/woocommerce`
4. `mapWooToERP()` function transforms data
5. Axios sends POST request to ERPNext API
6. ERPNext creates company and returns confirmation
7. Server logs response and notifies WooCommerce

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/)
- **Postman** (optional, for testing) - [Download](https://www.postman.com/)

---

## 🚀 Installation

### Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/woocommerce-erpnnext-integration.git
cd woocommerce-erpnnext-integration
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install:

- `express` - Web framework
- `axios` - HTTP client
- `nodemon` (dev dependency) - Auto-restart on file changes

### Step 3: Verify Installation

```bash
node --version  # Should show v18 or higher
npm --version   # Should show v9 or higher
```

---

## ⚙️ Configuration

### 1. Server Configuration

The server runs on **port 3001** by default. To change it, modify `server.js`:

```javascript
const PORT = 3001; // Change to your preferred port
```

### 2. ERPNext URL Configuration

For testing, the project uses a **mock ERPNext endpoint** on the same server:

```javascript
const ERPNEXT_URL = "http://localhost:3001/api/resource/Company";
```

**For Production:** Replace with your actual ERPNext URL:

```javascript
const ERPNEXT_URL = "https://your-erpnext-domain.com/api/resource/Company";
```

### 3. (Optional) Add Authentication

If your ERPNext requires authentication, add headers:

```javascript
const response = await axios.post(ERPNEXT_URL, erpData, {
  headers: {
    Authorization: "token YOUR_API_KEY:YOUR_API_SECRET",
    "Content-Type": "application/json",
  },
});
```

---

## 🎮 Usage

### Development Mode (with auto-restart)

```bash
npm run dev
```

This uses `nodemon` to automatically restart the server when you make changes.

### Production Mode

```bash
npm start
```

### Expected Output:

```
server is running on http://localhost:3001
webhook URL: http://localhost:3001/webhook/woocommerce
Mock ERPNext URL: http://localhost:3001/api/resource/Company
```

---

## 📡 API Endpoints

### 1. Webhook Endpoint (Main Integration)

**Endpoint:** `POST /webhook/woocommerce`

**Description:** Receives webhook data from WooCommerce

**Request Body:** WooCommerce order JSON

**Example:**

```bash
curl -X POST http://localhost:3001/webhook/woocommerce \
  -H "Content-Type: application/json" \
  -d '{
    "id": 12345,
    "status": "completed",
    "total": "299.00",
    "currency": "USD",
    "billing": {
      "first_name": "John",
      "last_name": "Doe",
      "email": "john@example.com",
      "phone": "1234567890",
      "address_1": "123 Main St",
      "city": "New York",
      "state": "NY",
      "postcode": "10001",
      "country": "US"
    },
    "meta_data": [
      {
        "key": "plan_name",
        "value": "Premium Plan"
      }
    ],
    "date_created": "2025-12-07T10:30:00"
  }'
```

**Response:**

```json
{
  "success": true,
  "message": "webhook received successfully"
}
```

---

### 2. Health Check Endpoint

**Endpoint:** `GET /`

**Description:** Check if server is running

**Response:**

```json
{
  "message": "woocommerce -> erpnext integration server",
  "status": "server is running"
}
```

---

### 3. Webhook Status Endpoint

**Endpoint:** `GET /webhook/woocommerce`

**Description:** Get webhook endpoint information

**Response:**

```json
{
  "message": "woocommerce -> erpnext integration server",
  "status": "server is running",
  "webhook_endpoint": "/webhook/woocommerce (POST only)"
}
```

---

### 4. Mock ERPNext Endpoint (Testing Only)

**Endpoint:** `POST /api/resource/Company`

**Description:** Simulates ERPNext Company creation (for testing)

**Request Body:** ERPNext-formatted company data

**Response:**

```json
{
  "success": true,
  "message": "Company created successfully in ERPNext",
  "data": {
    "name": "John Enterprise",
    "company_id": "COMP-2025-692",
    "customer_name": "John Doe",
    "status": "active",
    "created_at": "2025-12-07T14:12:04.799Z"
  }
}
```

---

## 🧪 Testing

### Option 1: Using Postman

1. **Download sample collection:** [Import this collection](https://www.postman.com/) _(link to your collection)_

2. **Or create manually:**
   - Method: `POST`
   - URL: `http://localhost:3001/webhook/woocommerce`
   - Headers: `Content-Type: application/json`
   - Body: Use the sample JSON from [API Endpoints](#api-endpoints) section

3. **Click "Send"**

4. **Check Terminal** - You should see:

```
step 1: webhook received from woocommerce
incoming woocommerce data: { ... }

step 2: transforming data using mapWooToERP
transformed erpnext data: { ... }

step 3: sending data to erpnext via axios

---------- mock erpnext: received company creation request ----------
company data received: { ... }
mock erpnext: sending success response back
response: { ... }

erpnext response received successfully
erpnext response data: { ... }

step 4: sending response back to woocommerce
response sent back to woocommerce
```

---

### Option 2: Using cURL

```bash
curl -X POST http://localhost:3001/webhook/woocommerce \
  -H "Content-Type: application/json" \
  -d @sample-webhook.json
```

Create `sample-webhook.json`:

```json
{
  "id": 12345,
  "status": "completed",
  "total": "299.00",
  "currency": "USD",
  "billing": {
    "first_name": "Shardul",
    "last_name": "Sharma",
    "email": "shardul@example.com",
    "phone": "9876543210",
    "address_1": "123 MG Road",
    "city": "Mumbai",
    "state": "Maharashtra",
    "postcode": "400001",
    "country": "IN"
  },
  "line_items": [
    {
      "id": 1,
      "name": "Premium Subscription Plan",
      "product_id": 789,
      "quantity": 1,
      "total": "299.00"
    }
  ],
  "meta_data": [
    {
      "key": "plan_name",
      "value": "Premium Monthly Plan"
    }
  ],
  "date_created": "2025-12-06T10:30:00"
}
```

---

## 📁 Project Structure

```
woocommerce-erpnnext-integration/
├── node_modules/           # Dependencies (auto-generated)
├── package.json            # Project configuration
├── package-lock.json       # Dependency lock file
├── server.js               # Main application file
├── README.md               # This file
├── learningPurpose.md      # Detailed learning documentation
└── .gitignore              # Git ignore rules
```

---

## 🔄 How It Works

### Data Transformation Example

**Input (WooCommerce):**

```json
{
  "id": 12345,
  "total": "299.00",
  "billing": {
    "first_name": "Shardul",
    "last_name": "Sharma",
    "email": "shardul@example.com"
  },
  "meta_data": [{ "key": "plan_name", "value": "Premium Plan" }]
}
```

**Output (ERPNext):**

```json
{
  "doctype": "Company",
  "company_name": "Shardul Enterprise",
  "company_email": "shardul@example.com",
  "customer_name": "Shardul Sharma",
  "subscription_plan": "Premium Plan",
  "subscription_amount": 299,
  "order_id": "12345"
}
```

### Field Mapping

| WooCommerce                     | Transformation | ERPNext                |
| ------------------------------- | -------------- | ---------------------- |
| `billing.first_name + last_name`| Concatenate    | `customer_name`        |
| `billing.first_name + " Enterprise"` | Concatenate    | `company_name`         |
| `billing.email`                 | Direct copy    | `company_email`        |
| `total`                         | parseFloat()   | `subscription_amount`  |
| `meta_data[plan_name].value`    | Array search   | `subscription_plan`    |
| `id`                            | toString()     | `order_id`             |

---

## 🛠️ Technologies Used

| Technology   | Purpose                    | Version |
| ------------ | -------------------------- | ------- |
| **Node.js**  | JavaScript runtime         | 18+     |
| **Express**  | Web framework              | 5.2+    |
| **Axios**    | HTTP client                | 1.7+    |
| **Nodemon**  | Development tool           | 3.1+    |
| **ES6 Modules** | Modern JavaScript imports | -       |

---

## 📝 Scripts

```json
{
  "start": "node server.js",        // Production mode
  "dev": "nodemon server.js"        // Development mode (auto-restart)
}
```

---

## 🐛 Troubleshooting

### Issue: Port Already in Use

**Error:** `Error: listen EADDRINUSE: address already in use :::3001`

**Solution:**

```bash
# Find process using port 3001
lsof -i :3001

# Kill the process
kill -9 <PID>

# Or change port in server.js
const PORT = 3002;  // Use different port
```

---

### Issue: Module Not Found

**Error:** `Cannot find module 'express'`

**Solution:**

```bash
# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

### Issue: Axios Connection Error

**Error:** `Error sending to ERPNext: connect ECONNREFUSED`

**Solution:**

- Check if ERPNext URL is correct
- Verify ERPNext server is running
- Check network/firewall settings
- For testing, use the mock endpoint (default)

---

## 🚀 Deployment

### Deploy to Production Server

1. **Copy files to server:**

```bash
scp -r . user@your-server.com:/path/to/app
```

2. **Install dependencies:**

```bash
ssh user@your-server.com
cd /path/to/app
npm install --production
```

3. **Use PM2 for process management:**

```bash
npm install -g pm2
pm2 start server.js --name woo-erp-integration
pm2 save
pm2 startup
```

4. **Configure WooCommerce webhook:**
   - Go to WooCommerce → Settings → Webhooks
   - Add new webhook
   - URL: `https://your-server.com/webhook/woocommerce`
   - Topic: `Order created` or `Subscription created`
   - Save

---

## 🔐 Security Recommendations

1. **Add Webhook Signature Verification**

```javascript
const crypto = require("crypto");

function verifyWebhookSignature(payload, signature, secret) {
  const hash = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return hash === signature;
}
```

2. **Use Environment Variables**

```bash
npm install dotenv
```

Create `.env`:

```env
PORT=3001
ERPNEXT_URL=https://your-erpnext.com/api/resource/Company
ERPNEXT_API_KEY=your_api_key
ERPNEXT_API_SECRET=your_api_secret
WEBHOOK_SECRET=your_webhook_secret
```

3. **Rate Limiting**

```bash
npm install express-rate-limit
```

4. **HTTPS Only** - Use SSL certificates in production

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Shardul Sharma**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Profile](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- WooCommerce REST API Documentation
- ERPNext/Frappe API Documentation
- Express.js Community
- Axios Contributors

---

## 📚 Additional Resources

- **Project Documentation:** See [learningPurpose.md](learningPurpose.md) for detailed explanations
- **WooCommerce Webhooks:** https://woocommerce.com/document/webhooks/
- **ERPNext API:** https://frappeframework.com/docs/user/en/api
- **Express.js Docs:** https://expressjs.com/
- **Axios Docs:** https://axios-http.com/

---

## 📊 Project Status

✅ **Phase 1:** Webhook Listener - Complete  
✅ **Phase 2:** Data Mapping - Complete  
✅ **Phase 3:** API Integration - Complete

**Next Steps:**

- [ ] Add authentication
- [ ] Implement retry logic
- [ ] Add database logging
- [ ] Create unit tests
- [ ] Add Docker support

---

## 💬 Support

If you have any questions or issues, please:

1. Check the [Troubleshooting](#troubleshooting) section
2. Review [learningPurpose.md](learningPurpose.md) for detailed explanations
3. Open an [issue](https://github.com/yourusername/repo/issues)
4. Contact: your.email@example.com

---

**⭐ Star this repo if you found it helpful!**

---

Made with ❤️ by Shardul Joshi
