import React from "react";

export default function EventDetailUser({ event, onBuyPass })  {
  return (
    <div className="max-w-5xl mx-auto bg-white shadow-md rounded-2xl overflow-hidden my-8">
      {/* Event Banner */}
      <div className="relative">
        <img
          src={event.image}
          alt={event.name}
          className="w-full h-64 sm:h-80 md:h-96 object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
            {event.name}
          </h1>
          <p className="text-gray-200 text-sm sm:text-base">{event.tagline}</p>
        </div>
      </div>

      {/* Event Details */}
      <div className="p-6 space-y-4">
        {/* Info Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-gray-700 text-sm sm:text-base">
          <div className="flex flex-col items-start">
            <span className="font-semibold">📅 Date</span>
            <span>{event.date}</span>
          </div>
          <div className="flex flex-col items-start">
            <span className="font-semibold">⏰ Time</span>
            <span>{event.time}</span>
          </div>
          <div className="flex flex-col items-start">
            <span className="font-semibold">📍 Location</span>
            <span>{event.location}</span>
          </div>
        </div>

        {/* Description */}
        <div>
          <h2 className="text-lg font-semibold mt-4 mb-2">About the Event</h2>
          <p className="text-gray-600 leading-relaxed">{event.description}</p>
        </div>

        {/* Pass Details */}
        <div>
          <h2 className="text-lg font-semibold mt-4 mb-2">Available Passes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {event.passes.map((pass) => (
              <div
                key={pass.type}
                className="border rounded-xl p-4 text-center hover:shadow-lg transition"
              >
                <h3 className="font-semibold text-gray-800">{pass.type}</h3>
                <p className="text-gray-500 mt-1">₹{pass.price}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Organizer Info */}
        {event.organizer && (
          <div>
            <h2 className="text-lg font-semibold mt-4 mb-2">Organizer</h2>
            <p className="text-gray-700">{event.organizer}</p>
          </div>
        )}

        {/* Action Button */}
        <div className="text-center mt-6">
          <button
            onClick={onBuyPass}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition w-full sm:w-auto"
          >
            Buy Pass Now
          </button>
        </div>
      </div>
    </div>
  );
};



