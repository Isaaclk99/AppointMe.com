const functions = require("firebase-functions");
const admin = require("firebase-admin");
const sgMail = require("em9289.gmail.com");

admin.initializeApp();
const db = admin.firestore();

// Set your SendGrid API key (keep it secret in Firebase environment)
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

// Trigger when new appointment is created
exports.sendAppointmentEmail = functions.firestore
  .document("appointments/{appointmentId}")
  .onCreate(async (snap, context) => {
    const data = snap.data();

    const msg = {
      to: "isaaclk99@gmail.com",   // Admin email (where notification goes)
      from: "noreply@yourapp.com",    // Verified sender from SendGrid
      subject: "New Appointment Booked",
      text: `New Appointment:
      Name: ${data.name}
      Phone: ${data.phone}
      Time: ${data.time}`
    };

    try {
      await sgMail.send(msg);
      console.log("✅ Email sent successfully");
    } catch (error) {
      console.error("❌ Error sending email:", error);
    }
  });