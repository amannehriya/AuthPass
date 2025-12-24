import React, { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

const StaffQRScanner = () => {
    const [scanResult, setScanResult] = useState("");
    const [errorMsg, setErrorMsg] = useState("");
    const [scanning, setScanning] = useState(true);
    const qrCodeRegionId = "qr-reader";
    const html5QrCodeRef = useRef(null);

    useEffect(() => {
        // Initialize the scanner
        const html5QrCode = new Html5Qrcode(qrCodeRegionId);
        html5QrCodeRef.current = html5QrCode;

        const config = {
            fps: 10, // Frames per second for scanning
            qrbox: getQRBoxSize(), // dynamic qr box size
            aspectRatio: window.innerWidth < 600 ? 1.0 : 1.3333,
        };

        html5QrCode
            .start(
                { facingMode: "environment" }, // Rear camera on phones
                config,
                (decodedText) => {
                    setScanResult(decodedText);
                    setScanning(false);
                    html5QrCode.stop().catch(console.error);
                    // Optionally call your backend verification API here
                    verifyPass(decodedText);
                },
                (errorMessage) => {
                    // Ignore small errors (common during scanning)
                    setErrorMsg(errorMessage);
                }
            )
            .catch((err) => {
                console.error("QR Code scanning failed:", err);
                setErrorMsg("Unable to access camera. Please check permissions.");
            });

        // Cleanup scanner on unmount
        return () => {
            if (html5QrCodeRef.current && html5QrCodeRef.current._isScanning) {
                html5QrCodeRef.current
                    .stop()
                    .then(() => html5QrCodeRef.current.clear())
                    .catch(() => { });
            }
        };
    }, []);

    const getQRBoxSize = () => {
        const minEdge = Math.min(window.innerWidth, window.innerHeight);
        const qrBoxSize = minEdge * 0.7;
        return { width: qrBoxSize, height: qrBoxSize };
    };

    const verifyPass = async (code) => {
        try {
            // Example API call — replace with your real backend endpoint
            const res = await fetch(`/api/verify-pass?code=${code}`);
            const data = await res.json();

            if (data.valid) {
                alert(`✅ Verified: ${data.user} for event ${data.event}`);
            } else {
                alert("❌ Invalid or already used pass");
            }
        } catch (error) {
            alert("Server verification failed");
            console.error(error);
        }
    };

    const restartScanning = () => {
        setScanResult("");
        setScanning(true);
        html5QrCodeRef.current
            .start(
                { facingMode: "environment" },
                { fps: 10, qrbox: getQRBoxSize() },
                (decodedText) => {
                    setScanResult(decodedText);
                    setScanning(false);
                    html5QrCodeRef.current.stop().catch(console.error);
                    verifyPass(decodedText);
                }
            )
            .catch(console.error);
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50">
            <h2 className="text-2xl font-bold mb-4 text-center">Scan User Pass</h2>

            {scanning ? (
                <div
                    id={qrCodeRegionId}
                    className="w-full max-w-sm aspect-square rounded-lg overflow-hidden shadow-md border bg-black"
                ></div>
            ) : (
                <div className="text-center">
                    <p className="text-green-600 font-semibold text-lg mb-2">
                        ✅ Scan Result:
                    </p>
                    <p className="break-all mb-4">{scanResult}</p>
                    <button
                        onClick={restartScanning}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
                    >
                        Scan Again
                    </button>
                </div>
            )}

            {errorMsg && (
                <p className="text-red-500 text-sm mt-2 text-center">{errorMsg}</p>
            )}
        </div>
    );
};

export default StaffQRScanner;
