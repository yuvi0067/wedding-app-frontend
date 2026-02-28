import { QRCodeCanvas } from "qrcode.react";

export default function HomePage() {
  const sessionId = "wedding123";
  const cameraUrl = `http://192.168.0.199:5173/camera/${sessionId}`;
  console.log("QR URL:", cameraUrl);

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h1>Scan to Upload Wedding Photos 📸</h1>

      <QRCodeCanvas value={cameraUrl} size={250} />

      <p style={{ marginTop: "20px" }}>{cameraUrl}</p>
    </div>
  );
}