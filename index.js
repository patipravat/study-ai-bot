const express = require("express");
const app = express();

app.use(express.urlencoded({ extended: true }));

function studyAI(msg) {
  msg = msg.toLowerCase();

  if (msg.startsWith("solve")) {
    return `🧮 Solution:
Step-by-step solving will appear here`;
  }

  if (msg.startsWith("explain")) {
    return `📘 Explanation:
Simple explanation of your topic`;
  }

  if (msg.startsWith("quiz")) {
    return `❓ Quiz:
What is 2+2?
A)3 B)4 C)5`;
  }

  return `🤖 Study AI Bot

Commands:
solve ...
explain ...
quiz ...`;
}

app.post("/whatsapp", (req, res) => {
  const msg = req.body.Body || "";
  const reply = studyAI(msg);

  res.set("Content-Type", "text/xml");
  res.send(`<Response><Message>${reply}</Message></Response>`);
});

app.get("/", (req, res) => {
  res.send("Bot running");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Server started"));