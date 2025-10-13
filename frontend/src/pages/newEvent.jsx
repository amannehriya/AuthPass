import react from 'react'

import { useState } from "react";
import Button from "../components/Button";
import { toast } from 'react-toastify';

export default function NewEvents() {
    const [step, setStep] = useState(1);
    const [error, setError] = useState({});

    const [form, setForm] = useState({
        eventName: "",
        eventType: "",
        description: "",
        organizer: "",
        startDate: "",
        endDate: "",
        venue: "",
        capacity: "",
        passType: "",
        passLimit: "",
        qrExpiry: "",
        allowMultiple: false,
        banner: null,
        logo: null,
    });

    const handleChange = (e) => {
        const { name, value, type, checked, files } = e.target;
        setForm({
            ...form,
            [name]:
                type === "checkbox"
                    ? checked
                    : type === "file"
                        ? files[0]
                        : value,
        });

    };

    let isFired = true;  //making them optimize if user will click multiple time on next button 


    const nextStep = () => {

  
        if (isFired) {

            // Validation rules for each step
            const requiredField = {
                1: ["eventName", "eventType", "organizer", "description"],
                2: ["startDate", "endDate", "venue"],
                3: ["passType", "passLimit"],
            }

            // Check which fields are required for this step
            const fields = requiredField[step] || [];

            // Validate: are all required fields filled?
            const allFilled = fields.every((field) => {
                const value = form[field];
                return value !== "" && value !== null && value !== undefined;

            })


            if (!allFilled) {
                toast.error("⚠️ Please fill all required fields before moving to the next step.",{autoClose:5000});

                isFired = false;
                setTimeout(() => {
                    console.log("done")
                    isFired = true;
                }, 5000)

                return;

            }

            if (step < 4) setStep((prev) => (prev + 1));


        }
    }


    const prevStep = () => setStep((prev) => Math.max(prev - 1, 1));

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Event Created:", form);
        alert("🎉 Event Created Successfully!");
    };

    // progress percentage
    const progress = (step / 4) * 100;

    return (
        <div className="min-h-screen bg-gray-100 p-6 flex justify-center">
            <div className="w-full max-w-4xl bg-white shadow-xl rounded-2xl p-8">


                {/* Progress bar */}
                <div className="mb-6">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                        <span>Step {step} of 4</span>
                        <span>{Math.round(progress)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>


                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* STEP 1 */}
                    {step === 1 && (
                        <section>
                            <h3 className="text-xl font-semibold text-gray-700 mb-4">🏷 Basic Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    name="eventName"
                                    placeholder="Event Name"
                                    value={form.eventName}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                    required
                                />
                                <input
                                    type="text"
                                    name="eventType"
                                    placeholder="Event Type (Workshop, Seminar...)"
                                    value={form.eventType}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                />
                                <input
                                    type="text"
                                    name="organizer"
                                    placeholder="Organized By"
                                    value={form.organizer}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                    required
                                />
                                <textarea
                                    name="description"
                                    placeholder="Event Description"
                                    value={form.description}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full md:col-span-2"
                                    rows={3}
                                />
                            </div>
                        </section>
                    )}

                    {/* STEP 2 */}
                    {step === 2 && (
                        <section>
                            <h3 className="text-xl font-semibold text-gray-700 mb-4">🕓 Date & Venue</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="datetime-local"
                                    name="startDate"
                                    value={form.startDate}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                    required
                                />
                                <input
                                    type="datetime-local"
                                    name="endDate"
                                    value={form.endDate}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                    required
                                />
                                <input
                                    type="text"
                                    name="venue"
                                    placeholder="Venue Name / Address"
                                    value={form.venue}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full md:col-span-2"
                                />
                                <input
                                    type="number"
                                    name="capacity"
                                    placeholder="Capacity"
                                    value={form.capacity}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                />
                            </div>
                        </section>
                    )}

                    {/* STEP 3 */}
                    {step === 3 && (
                        <section>
                            <h3 className="text-xl font-semibold text-gray-700 mb-4">🎟 Pass & Security</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <select
                                    name="passType"
                                    value={form.passType}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                >
                                    <option value="">Select Pass Type</option>
                                    <option value="Free">Free</option>
                                    <option value="Paid">Paid</option>
                                    <option value="Invite-only">Invite-only</option>
                                </select>
                                <input
                                    type="number"
                                    name="passLimit"
                                    placeholder="Max Passes Per User"
                                    value={form.passLimit}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                />
                                <input
                                    type="datetime-local"
                                    name="qrExpiry"
                                    value={form.qrExpiry}
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                />
                                <label className="flex items-center space-x-2 p-3 border rounded-lg">
                                    <input
                                        type="checkbox"
                                        name="allowMultiple"
                                        checked={form.allowMultiple}
                                        onChange={handleChange}
                                    />
                                    <span>Allow Multiple Entries</span>
                                </label>
                            </div>
                        </section>
                    )}

                    {/* STEP 4 */}
                    {step === 4 && (
                        <section>
                            <h3 className="text-xl font-semibold text-gray-700 mb-4">🎨 Media & Branding</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="file"
                                    name="banner"
                                    accept="image/*"
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                />
                                <input
                                    type="file"
                                    name="logo"
                                    accept="image/*"
                                    onChange={handleChange}
                                    className="border rounded-lg p-3 w-full"
                                />
                            </div>
                        </section>
                    )}



                    {/* BUTTONS */}
                    <div className="flex justify-between mt-8">
                        {step > 1 && (
                            <Button
                                type="button"
                                onClick={prevStep}
                                className="bg-gray-600 text-gray-700 hover:bg-gray-300"
                            >
                                ← Previous
                            </Button>
                        )}


                        {step < 4 ? (
                            <Button
                                type="button"
                                onClick={nextStep}
                                assName="bg-blue-600 text-white hover:bg-blue-700 ml-auto"  >
                                Next →
                            </Button>
                        ) : (
                            <Button
                                type="submit"
                                className="bg-green-600 text-white hover:bg-green-700 ml-auto"
                            >
                                ✅ Create Event
                            </Button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
}
