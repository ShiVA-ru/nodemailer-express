import nodemailer from "nodemailer";
import config from "../config";

export const emailAdapter = {
  async sendTestEmail() {
    // Generate a test account
    const testAccount = await nodemailer.createTestAccount();

    console.log("Test account created:");
    console.log("  User: %s", testAccount.user);
    console.log("  Pass: %s", testAccount.pass);

    // Create a transporter
    const transporter = nodemailer.createTransport({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: testAccount.smtp.secure,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass,
      },
    });

    // Send a test message
    const info = await transporter.sendMail({
      from: `"Test App" <${testAccount.user}>`,
      to: "secman@bk.ru",
      subject: "Hello from Ethereal!",
      text: "This message was sent using Ethereal.",
      html: "<p>This message was sent using <b>Ethereal</b>.</p>",
    });

    console.log("Message sent: %s", info.messageId);
    console.log("Preview: %s", nodemailer.getTestMessageUrl(info));
  },
  async sendEmail() {
    // Create a transporter
    try {
      const transporter = nodemailer.createTransport({
        host: "smtp.mail.ru",
        port: +config.smtpPort,
        secure: true, // Start unencrypted, upgrade via STARTTLS
        auth: {
          user: config.emailAddress,
          pass: config.emailPassword,
        },
        // tls: {
        //   rejectUnauthorized: false, // только для тестирования!
        // },
      });

      // Send a test message
      const info = await transporter.sendMail({
        from: `"Test App" <${config.emailAddress}>`,
        to: "secman@bk.ru",
        subject: "Hello from Ethereal!",
        text: "This message was sent using Ethereal.",
        html: "<p>This message was sent using <b>Ethereal</b>.</p>",
      });

      console.log("Message sent: %s", info.messageId);
      return info;
    } catch (e) {
      console.error(e);
    }
  },
};
