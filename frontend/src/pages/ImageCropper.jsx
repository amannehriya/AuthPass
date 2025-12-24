import React, { useState, useCallback, useRef } from "react";
import ReactCrop, { centerCrop, makeAspectCrop } from "react-image-crop";
import "react-image-crop/dist/ReactCrop.css";
import Button from "../components/Button";

export default function ImageCropper({ image, onSave, onCancel }) {
  //make sure image isan url not a file use this for conevrting file into--- url URL.createObjectURL(file)
  //onsave yaha se ek file chli jayegi parent component me

  // console.log(image)
  const [crop, setCrop] = useState();
  const [completedCrop, setCompletedCrop] = useState(null);
  const imgRef = useRef(null);
  const aspect = 16 / 9; // your desired ratio (or make dynamic)

  const onImageLoad = (e) => {
    const { width, height } = e.currentTarget;
    setCrop(centerCrop(makeAspectCrop({ unit: "%", width: 90 }, aspect, width, height), width, height));
  };

  const getCroppedImage = useCallback(() => {
    if (!completedCrop || !imgRef.current) return;
    const canvas = document.createElement("canvas");
    const scaleX = imgRef.current.naturalWidth / imgRef.current.width;
    const scaleY = imgRef.current.naturalHeight / imgRef.current.height;

    canvas.width = completedCrop.width * scaleX;
    canvas.height = completedCrop.height * scaleY;
    const ctx = canvas.getContext("2d");

    ctx.drawImage(
      imgRef.current,
      completedCrop.x * scaleX,
      completedCrop.y * scaleY,
      completedCrop.width * scaleX,
      completedCrop.height * scaleY,
      0,
      0,
      canvas.width,
      canvas.height
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (!blob) return;
        const file = new File([blob], "cropped-image.jpg", { type: "image/jpeg" });
        resolve(file);
      }, "image/jpeg");
    });
  }, [completedCrop]);

  const handleSave = async () => {
    const file = await getCroppedImage();
    if (file) onSave(file); // send to parent before unmount
  };

  return (
    <div style={{ textAlign: "center", padding: 20 }} className="bg-zinc-500">
      <ReactCrop
        crop={crop}
        onChange={(_, percentCrop) => setCrop(percentCrop)}
        onComplete={(c) => setCompletedCrop(c)}
        aspect={aspect}
      >
        <img ref={imgRef} alt="Crop" src={image} onLoad={onImageLoad} style={{ maxHeight: 400 }} />
      </ReactCrop>

      <div  className="mt-14 space-x-2">
        <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">Save</Button>
        <Button onClick={onCancel}>Cancel</Button>
      </div>
    </div>
  );
}
