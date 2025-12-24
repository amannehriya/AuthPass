import { LogOut } from "lucide-react";
import React from "react";
import Button from "../components/Button";

const AdminSettings = () => {
  return (
    <div className="p-6 space-y-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-semibold text-gray-800">Admin Settings</h1>

      {/* Profile Settings */}
      <section className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Profile Settings</h2>
        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li className="hover:cursor-pointer">Update name, email, and phone number</li>
          <li className="hover:cursor-pointer">Change password and profile picture</li>
          <li className="hover:cursor-pointer">Enable 2FA (Two-Factor Authentication)</li>
          <li className="hover:cursor-pointer">Manage login sessions</li>
        </ul>
      </section>

      {/* Application Settings */}
      <section className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Application Settings</h2>
        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li  className="hover:cursor-pointer">Contact details and support email</li>
          <li  className="hover:cursor-pointer">Global notifications control</li>
        </ul>
      </section>

      {/* Security Settings */}
      <section className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Security Settings</h2>
        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li>Password policy management</li>
          <li>Auto-logout after inactivity</li>
        </ul>
      </section>

      {/* Backup & System Settings */}
      <section className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">Backup & System</h2>
        <ul className="list-disc ml-6 text-gray-600 space-y-1">
          <li>Backup and restore database</li>
          <li>Enable maintenance mode</li>
        </ul>
      </section>

       <Button className=" bg-red-500 p-3 rounded-2xl shadow-md gap-2  text-gray-600 hover:bg-red-700   flex">
            <LogOut size={20} /> {open && <span className=" sm:inline-block">Logout</span>}
          </Button>
    </div>
  );
};

export default AdminSettings;
