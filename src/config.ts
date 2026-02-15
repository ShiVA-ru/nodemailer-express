import * as dotenv from "dotenv";

dotenv.config();

const config = {
  port: process.env.PORT || "",
  emailAddress: process.env.EMAIL_ADDRESS || "",
  emailPassword: process.env.EMAIL_PASSWORD || "",
  smtpAddress: process.env.SMTP_ADDRESS || "",
  smtpPort: process.env.SMTP_PORT || "",
};

export default config;
