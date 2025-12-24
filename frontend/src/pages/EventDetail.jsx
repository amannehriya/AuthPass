import React, { useEffect, useState } from "react";
import { Crop } from 'lucide-react'
import { useNavigate } from "react-router-dom";
import ImageCropper from "./ImageCropper";

const Button = React.lazy(() => import("../components/Button"));



export default function EventDetail({ event }) {
  // Default event data (for preview)
  const initialData = event || {
    eventName: "Tech Innovation Summit 2025",
    eventType: "Conference",
    description:
      "A gathering of top industry leaders to discuss the latest trends in technology and innovation.",
    startDate: "2025-11-10",
    endDate: "2025-11-12",
    venue: "Bangalore International Convention Centre",
    capacity: 300,
    passType: "VIP",
    passLimit: 100,
    qrExpiry: "2025-11-09",
    allowMultiple: true,
    banner:
      "https://images.unsplash.com/photo-1503424886307-b090341d25d1?auto=format&fit=crop&w=1350&q=80",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
  };

  const [eventData, setEventData] = useState(initialData);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState(initialData);
  const [imageCrop, setImageCrop] = useState(false);
  const [tempBanner, setTempBanner] = useState(null);


  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;
    setEditedData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? checked : type === "file" ? files[0] : value,
    }));
  };

  const handleEdit = () => setIsEditing(true);


  function handleCrop(croppedFile) {
    if (croppedFile) {
      // console.log("cropped file",croppedFile);
      setEditedData(prev => ({ ...prev, banner: croppedFile }));
      setImageCrop(false); // now unmount cropper safely
    }
  }



  const handleCancel = () => {
    setEditedData(eventData);
    setIsEditing(false);
    

  };

  const handleSave = () => {
    setEventData(editedData);
    setIsEditing(false);
  };``

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col items-center">

      {
        imageCrop ? <ImageCropper
          image={URL.createObjectURL(editedData.banner)}
          onSave={handleCrop}
          onCancel={() => setImageCrop(false)} /> :
          <div className="w-full max-w-5xl bg-white shadow-lg rounded-2xl overflow-hidden">


            {/* Banner */}
            {eventData.banner && (
              <div className="w-full h-56 md:h-72 overflow-hidden">
                <img
                  src={
                    editedData.banner instanceof File
                      ? URL.createObjectURL(editedData.banner)
                      : editedData.banner
                  }
                  alt="Event Banner"
                  className="w-full h-full object-contain "
                />
              </div>
            )}
            {
              isEditing && (
                <div className="flex justify-between">
                  <input
                    className="text-sm mt-2"
                    type="file" name="banner"
                    onChange={handleChange} />

                  <Crop style={{ cursor: 'pointer' }}
                    onClick={() => { setImageCrop(true) }} />

                </div>
              )
            }

            {/* Content */}
            <div className="p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
                <div>
                  {isEditing ? (
                    <input
                      type="text"
                      name="eventName"
                      value={editedData.eventName}
                      onChange={handleChange}
                      className="border rounded-lg p-2 w-full md:w-80 font-semibold text-lg"
                    />
                  ) : (
                    <h1 className="text-2xl md:text-3xl font-bold  text-gray-800">
                      {eventData.eventName}
                    </h1>
                  )}
                  {isEditing ? (
                    <input
                      type="text"
                      name="eventType"
                      value={editedData.eventType}
                      onChange={handleChange}
                      className="border rounded-lg p-2 mt-2 w-full md:w-60 text-gray-600"
                    />
                  ) : (
                    <p className="text-gray-500">{eventData.eventType}</p>
                  )}
                </div>

                <div className="flex flex-col items-center mt-4 md:mt-0">
                  {eventData.logo && (
                    <img
                      src={
                        eventData.logo instanceof File
                          ? URL.createObjectURL(eventData.logo)
                          : eventData.logo
                      }
                      alt="Logo"
                      className="w-16 h-16 md:w-20 md:h-20 rounded-full border object-contain"
                    />
                  )}
                  {isEditing && (
                    <input
                      type="file"
                      name="logo"
                      accept="image/*"
                      onChange={handleChange}
                      className="mt-2 text-sm"
                    />
                  )}
                </div>
              </div>

              {/* Event Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <EditableField
                  label="Description"
                  name="description"
                  value={editedData.description}
                  isEditing={isEditing}
                  handleChange={handleChange}
                />
                <EditableField
                  label="Start Date"
                  name="startDate"
                  type="date"
                  value={editedData.startDate}
                  isEditing={isEditing}
                  handleChange={handleChange}
                />
                <EditableField
                  label="End Date"
                  name="endDate"
                  type="date"
                  value={editedData.endDate}
                  isEditing={isEditing}
                  handleChange={handleChange}
                />
                <EditableField
                  label="Venue"
                  name="venue"
                  value={editedData.venue}
                  isEditing={isEditing}
                  handleChange={handleChange}
                />
                <EditableField
                  label="Capacity"
                  name="capacity"
                  type="number"
                  value={editedData.capacity}
                  isEditing={isEditing}
                  handleChange={handleChange}
                />
                <EditableField
                  label="Pass Type"
                  name="passType"
                  value={editedData.passType}
                  isEditing={isEditing}
                  handleChange={handleChange}
                />
                <EditableField
                  label="Pass Limit"
                  name="passLimit"
                  type="number"
                  value={editedData.passLimit}
                  isEditing={isEditing}
                  handleChange={handleChange}
                />
                <EditableField
                  label="QR Expiry"
                  name="qrExpiry"
                  type="date"
                  value={editedData.qrExpiry}
                  isEditing={isEditing}
                  handleChange={handleChange}
                />
                <EditableField
                  label="Allow Multiple Entries"
                  name="allowMultiple"
                  type="checkbox"
                  checked={editedData.allowMultiple}
                  isEditing={isEditing}
                  handleChange={handleChange}
                />
                {isEditing && (
                  <EditableField
                    label="Banner Image"
                    name="banner"
                    type="file"
                    isEditing={isEditing}
                    handleChange={handleChange}
                  />
                )}
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-4 mt-8">
                {isEditing ? (
                  <>
                    <Button variant="success" onClick={handleSave}>
                      Save
                    </Button>
                    <Button variant="secondary" onClick={handleCancel}>
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button variant="primary" onClick={handleEdit}>
                    Edit
                  </Button>
                )}
              </div>
            </div>
          </div>
      }
    </div>
  );
}

// Reusable editable field
const EditableField = ({
  label,
  name,
  value,
  checked,
  type = "text",
  isEditing,
  handleChange,
}) => {
  return (
    <div className="bg-gray-100 rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <p className="text-sm text-gray-500 font-medium mb-1">{label}</p>
      {isEditing ? (
        type === "checkbox" ? (
          <input
            type="checkbox"
            name={name}
            checked={checked}
            onChange={handleChange}
          />
        ) : type === "file" ? (
          <input
            type="file"
            name={name}
            onChange={handleChange}
            className="text-sm"
          />
        ) : type === "date" || type === "number" ? (
          <input
            type={type}
            name={name}
            value={value}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
          />
        ) : (
          <textarea
            name={name}
            value={value}
            onChange={handleChange}
            className="border rounded-lg p-2 w-full"
            rows={2}
          />
        )
      ) : (
        <p className="text-base text-gray-800 font-semibold break-words">
          {type === "checkbox" ? (checked ? "Yes" : "No") : value || "—"}
        </p>
      )}
    </div>
  );
};
