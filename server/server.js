const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const { Resend } = require("resend");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.error("MongoDB Error:", err));

// Message Schema
const messageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    purpose: { type: String, required: true },
    message: { type: String, required: true },
  },
  { timestamps: true }
);

const Message = mongoose.model("Message", messageSchema);

// Contact Route (MongoDB + Gmail Notification via Resend)
app.post("/api/contact", async (req, res) => {
  try {
    const { name, email, purpose, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ error: "All required fields must be filled." });
    }

    // 1. Save to MongoDB Atlas
    const saved = await Message.create({ name, email, purpose, message });

    // 2. Send Email Notification to your Gmail
    if (process.env.RESEND_API_KEY) {
      await resend.emails.send({
        from: "Portfolio <onboarding@resend.dev>",
        to: "suryanshshukla2122m@gmail.com",
        replyTo: email,
        subject: `New Portfolio Inquiry: ${purpose} — ${name}`,
        html: `
          <div style="font-family: sans-serif; line-height: 1.6; color: #111;">
            <h2 style="margin-bottom: 12px;">New Message from Portfolio</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Purpose:</strong> ${purpose}</p>
            <hr style="border: none; border-top: 1px solid #ddd; margin: 16px 0;" />
            <p style="white-space: pre-wrap;">${message}</p>
          </div>
        `,
      });
    }

    res.status(201).json({ success: true, data: saved });
  } catch (err) {
    console.error("Contact Error:", err);
    res.status(500).json({ error: "Server error. Please try again." });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));