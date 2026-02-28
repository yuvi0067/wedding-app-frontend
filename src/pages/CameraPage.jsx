import { useEffect, useRef, useState } from "react";

export default function CameraPage() {
  const videoRef = useRef(null);
  const [status, setStatus] = useState("Initializing camera...");

  useEffect(() => {
    async function startCamera() {
      try {
        console.log("Requesting camera...");

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          setStatus("Camera API not supported in this browser.");
          return;
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "environment" },
        });

        console.log("Camera stream received");
        setStatus("Camera started ✅");

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error("Camera error:", err);
        setStatus("Camera Error: " + err.message);
      }
    }

    startCamera();
  }, []);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>Camera Page 📸</h2>

      <p>{status}</p>

      <video
        ref={videoRef}
        autoPlay
        playsInline
        style={{ width: "100%", maxWidth: "400px", background: "black" }}
      />
    </div>
  );
}