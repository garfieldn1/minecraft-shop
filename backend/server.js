const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const BOT_TOKEN = "8418846406:AAGRxkAERYqN9vqFnInj6YqxiEAmqR6jjtI";
const CHAT_ID = "-1006465627311"; // faqat getUpdates dan olingan

app.post("/send-message", async (req, res) => {
  const { name, email, message } = req.body;

  try {
    const response = await axios.post(
      `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
      {
        chat_id: CHAT_ID,
        text: `👤 ${name}\n📧 ${email}\n\n💬 ${message}`,
      }
    );

    res.json({ success: true });
  } catch (error) {
    console.log("TELEGRAM ERROR:", error.response?.data);
    res.status(500).json({ success: false });
  }
});

app.listen(5000, () => console.log("Server running on 5000"));


// // backend/server.js
// const express = require("express");
// const axios = require("axios");
// const cors = require("cors");

// app = express();
// app.use(cors());
// app.use(express.json());

// const BOT_TOKEN = "8418846406:AAGRxkAERYqN9vqFnInj6YqxiEAmqR6jjtI"; // Bot tokeningiz
// const CHAT_ID = "-1006465627311";       // Chat ID (o'zingizni yoki guruh)

// app.post("/send-message", async (req, res) => {
//   const { name, email, message } = req.body;

//   try {
//     await axios.post(
//       `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`,
//       {
//         chat_id: CHAT_ID,
//         text: `New message from Contact form:\nName: ${name}\nEmail: ${email}\nMessage: ${message}`
//       }
//     );
//     res.status(200).json({ success: true });
//   } catch (error) {
//     res.status(500).json({ success: false, error: error.message });
//   }
// });

// app.listen(5000, () => console.log("Server running on port 5000"));

// 