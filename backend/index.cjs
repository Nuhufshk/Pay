const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Mock In-Memory Database
let customers = [
  {
    id: "CUS001",
    name: "John Doe",
    email: "johndoe@email.com",
    phone: "0241234567",
    balance: 500.00,
    amountOwed: 120.00
  },
  {
    id: "CUS002",
    name: "Jane Smith",
    email: "janesmith@email.com",
    phone: "0557654321",
    balance: 1200.00,
    amountOwed: 450.00
  },
  {
    id: "CUS003",
    name: "Kwame Mensah",
    email: "kmensah@email.com",
    phone: "0209876543",
    balance: 50.00,
    amountOwed: 80.00
  }
];

// POST to reset database state (useful for testing/demo resets)
app.post('/api/reset', (req, res) => {
  customers = [
    {
      id: "CUS001",
      name: "John Doe",
      email: "johndoe@email.com",
      phone: "0241234567",
      balance: 500.00,
      amountOwed: 120.00
    },
    {
      id: "CUS002",
      name: "Jane Smith",
      email: "janesmith@email.com",
      phone: "0557654321",
      balance: 1200.00,
      amountOwed: 450.00
    },
    {
      id: "CUS003",
      name: "Kwame Mensah",
      email: "kmensah@email.com",
      phone: "0209876543",
      balance: 50.00,
      amountOwed: 80.00
    }
  ];
  res.json({ message: "Database reset successful", customers });
});

// GET /api/customer/:id
app.get('/api/customer/:id', (req, res) => {
  const customerId = req.params.id.trim().toUpperCase();
  const customer = customers.find(c => c.id === customerId);

  if (customer) {
    res.json(customer);
  } else {
    res.status(404).json({ message: "Customer record not found." });
  }
});

// POST /api/payments
app.post('/api/payments', (req, res) => {
  const { customerId, momoNumber, amount, simulationStatus, failureReason } = req.body;

  // Basic API validations
  if (!customerId || !momoNumber || amount === undefined) {
    return res.status(400).json({ message: "Missing required fields." });
  }

  const customerIndex = customers.findIndex(c => c.id === customerId.trim().toUpperCase());
  if (customerIndex === -1) {
    return res.status(404).json({ message: "Customer record not found." });
  }

  const customer = customers[customerIndex];

  if (amount <= 0) {
    return res.status(400).json({ message: "Amount must be greater than 0." });
  }

  if (amount > customer.amountOwed) {
    return res.status(400).json({ message: "Amount cannot exceed amount owed." });
  }

  // Generate a random transaction reference
  const reference = "TXN-" + Math.floor(10000000 + Math.random() * 90000000);

  // We introduce a simulated network delay to make the transaction look realistic
  setTimeout(() => {
    // Determine the status to return based on the simulation request or randomly
    const status = simulationStatus || "SUCCESS";

    if (status === "SUCCESS") {
      // Update customer record
      customers[customerIndex].amountOwed = parseFloat((customer.amountOwed - amount).toFixed(2));
      customers[customerIndex].balance = parseFloat((customer.balance - amount).toFixed(2));
      
      return res.json({
        status: "SUCCESS",
        reference,
        amount,
        customerId,
        timestamp: new Date().toISOString(),
        message: "Payment completed successfully."
      });
    } else if (status === "FAILED") {
      const reason = failureReason || "Insufficient funds";
      return res.json({
        status: "FAILED",
        reference,
        amount,
        customerId,
        reason,
        timestamp: new Date().toISOString(),
        message: `Payment failed: ${reason}`
      });
    } else {
      // PENDING state
      return res.json({
        status: "PENDING",
        reference,
        amount,
        customerId,
        timestamp: new Date().toISOString(),
        message: "Payment is pending mobile operator authorization."
      });
    }
  }, 1500); // 1.5 second delay to simulate API processing
});

app.listen(PORT, () => {
  console.log(`Mock payment backend server is running on port ${PORT}`);
});
