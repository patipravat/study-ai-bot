const express = require("express");
const OpenAI = require("openai");

const app = express();

// 🔐 Replace with your OpenAI API Key
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

app.use(express.urlencoded({ extended: true }));

// 🧠 AI Function
async function studyAI(msg) {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content: "You are a helpful study teacher. Explain answers in simple, step-by-step format for students. Keep answers clear and not too long."
        },
        {
          role: "user",
          content: msg
        }
      ]
    });

    return response.choices[0].message.content;
  } catch (error) {
    console.error(error);
    return "❌ Error in AI response. Please try again.";
  }
}

// 📲 WhatsApp Webhook
app.post("/whatsapp", async (req, res) => {
  const incomingMsg = req.body.Body || "";

  const reply = await studyAI(incomingMsg);

  res.set("Content-Type", "text/xml");
  res.send(`<Response><Message>${reply}</Message></Response>`);
});

// 🌐 Home route
app.get("/", (req, res) => {
  res.send("Study AI Bot is running 🚀");
});

// ✅ Optional check
app.get("/whatsapp", (req, res) => {
  res.send("Webhook is live ✅");
});

// 🚀 Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});