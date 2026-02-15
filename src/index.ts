import express from "express";
import { emailAdapter } from "./adapters/email-adapter";
import config from "./config";

const bootstrap = async () => {
  const app = express();

  app.use(express.json());

  app.get("/", async (_req, res) => {
    const info = await emailAdapter.sendEmail(
      "secman@bk.ru",
      "Hello from Ethereal!",
      "<p>This message was sent using <b>Ethereal</b>.</p>",
    );
    console.log(info);
    res.status(200).send("Hello world!");
  });

  // порт приложения
  const PORT = config.port || "";

  if (process.env.VERCEL !== "1") {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  }

  return app;
};

bootstrap();
