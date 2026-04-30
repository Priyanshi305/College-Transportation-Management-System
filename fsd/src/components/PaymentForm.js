import { useState } from "react";
import axios from "axios";

function PaymentForm() {
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [mode, setMode] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation: Check for empty fields
    if (!amount.trim() || !date.trim() || !mode.trim()) {
      alert("Please fill in all fields!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/payments/pay", {
        amount,
        date,
        mode,
      });

      if (res.data.success) {
        setPaymentId(res.data.paymentId);
        setMessage(`✅ Payment successful! Your Payment ID is ${res.data.paymentId}`);
        
        // Clear form after successful submission
        setAmount("");
        setDate("");
        setMode("");
        
        // Clear message after 5 seconds
        setTimeout(() => {
          setMessage("");
          setPaymentId("");
        }, 5000);
      }
    } catch (err) {
      console.error("Payment error:", err);
      setMessage("❌ Payment failed! " + (err.response?.data?.error || err.message));
      setTimeout(() => setMessage(""), 5000);
    }
  };

  return (
    <div className="form-container">
      <h2>Payment</h2>
      
      {message && <p className="status-message">{message}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="amount">Amount</label>
        <input
          id="amount"
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <label htmlFor="date">Date</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label htmlFor="mode">Payment Mode</label>
        <select
          id="mode"
          value={mode}
          onChange={(e) => setMode(e.target.value)}
          required
        >
          <option value="">Select Payment Mode</option>
          <option value="UPI">UPI</option>
          <option value="Card">Card</option>
          <option value="Cash">Cash</option>
        </select>

        <button type="submit">Submit Payment</button>
      </form>

      {paymentId && (
        <p className="muted" style={{ marginTop: 12 }}>
          Your Payment ID: {paymentId}
        </p>
      )}
    </div>
  );
}

export default PaymentForm;
