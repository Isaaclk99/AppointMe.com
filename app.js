// Firebase config (replace with your Firebase project config)
const firebaseConfig = {
  apiKey: "AIzaSyAn1d2LPEIswzoDqUiYSSzhQ90GaRwloOw",
  authDomain: "appointme-345f.firebaseapp.com",
  projectId: "appointme-345f",
};
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore(app);

document.getElementById("appointmentForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const time = document.getElementById("time").value;

  try {
    await db.collection("appointments").add({
      name,
      phone,
      time,
      createdAt: new Date()
    });
    alert("✅ Appointment submitted!");

    // Reset form
    document.getElementById("appointmentForm").reset();
  } catch (error) {
    console.error("❌ Error:", error);
    alert("Error submitting appointment");
  }
});