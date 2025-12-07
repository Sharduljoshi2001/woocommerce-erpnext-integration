# Quick Start Cheatsheet

## 🚀 Setup (First Time Only)

```bash
# 1. Clone repository
git clone <your-repo-url>
cd woocommerce-erpnnext-integration

# 2. Install dependencies
npm install

# 3. Start server
npm run dev
```

---

## ⚡ Common Commands

```bash
# Start development server (auto-restart)
npm run dev

# Start production server
npm start

# Install new package
npm install <package-name>

# Check Node version
node --version

# Check npm version
npm --version
```

---

## 📡 Testing URLs

```bash
# Health check
curl http://localhost:3001/

# Test webhook (GET)
curl http://localhost:3001/webhook/woocommerce

# Test webhook (POST) - use Postman with sample JSON
POST http://localhost:3001/webhook/woocommerce
```

---

## 🔍 Debugging

```bash
# Check if port is in use
lsof -i :3001

# Kill process on port
kill -9 <PID>

# View logs in real-time
npm run dev

# Check for errors
cat logs/*.log
```

---

## 📝 Key Files

| File | Purpose |
|------|---------|
| `server.js` | Main application |
| `package.json` | Dependencies & scripts |
| `README.md` | Full documentation |
| `learningPurpose.md` | Learning guide |
| `.env.example` | Environment template |

---

## 🎯 Integration Flow

```
WooCommerce → Webhook → Your Server → Transform → ERPNext
```

1. **Receive:** `/webhook/woocommerce` (POST)
2. **Transform:** `mapWooToERP(data)`
3. **Send:** Axios POST to ERPNext
4. **Response:** Log & reply to WooCommerce

---

## 🧪 Sample WooCommerce Webhook JSON

```json
{
  "id": 12345,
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
    { "key": "plan_name", "value": "Premium Plan" }
  ],
  "date_created": "2025-12-07T10:30:00"
}
```

---

## 🔧 Configuration

```javascript
// Change port
const PORT = 3001;

// Change ERPNext URL
const ERPNEXT_URL = 'http://localhost:3001/api/resource/Company';
```

---

## ❌ Common Errors & Fixes

| Error | Solution |
|-------|----------|
| Port in use | `kill -9 $(lsof -t -i:3001)` |
| Module not found | `npm install` |
| Axios error | Check URL/network |
| Cannot POST | Check route path has `/` |

---

## 📦 Dependencies

```json
{
  "express": "^5.2.1",
  "axios": "^1.7.0",
  "nodemon": "^3.1.11" (dev)
}
```

---

## 🎓 Interview Points

- **Webhooks:** Real-time event notifications
- **Data Mapping:** Transform WooCommerce → ERPNext
- **Axios:** HTTP client for API requests
- **Async/Await:** Non-blocking operations
- **Try-Catch:** Error handling
- **Express:** REST API framework

---

## 📚 Quick Links

- [Full README](README.md)
- [Learning Guide](learningPurpose.md)
- [WooCommerce API](https://woocommerce.github.io/woocommerce-rest-api-docs/)
- [ERPNext API](https://frappeframework.com/docs/user/en/api)
- [Express Docs](https://expressjs.com/)
- [Axios Docs](https://axios-http.com/)

---

## 💡 Pro Tips

1. **Use nodemon** - Auto-restart on changes
2. **Check logs** - Terminal shows all steps
3. **Test mock first** - Before connecting real ERPNext
4. **Read errors** - They tell you exactly what's wrong
5. **Git commit often** - Save your progress

---

**Need help? Check README.md or learningPurpose.md** 🚀
