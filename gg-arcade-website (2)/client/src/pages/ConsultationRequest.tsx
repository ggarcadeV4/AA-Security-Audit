import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import Navigation from "@/components/Navigation";

interface CabinetConfig {
  cabinetType: string;
  hasComputer: boolean;
  buttonType: string;
  hasCustomArtwork: boolean;
  addons: string[];
  price: number;
}

export default function ConsultationRequest() {
  const [, setLocation] = useLocation();
  const [cabinetConfig, setCabinetConfig] = useState<CabinetConfig | null>(null);

  useEffect(() => {
    // Get cabinet configuration from sessionStorage
    const configStr = sessionStorage.getItem("cabinetConfig");
    if (configStr) {
      try {
        const config = JSON.parse(configStr);
        setCabinetConfig(config);
      } catch (e) {
        console.error("Failed to parse cabinet config:", e);
      }
    }
  }, []);

  return (
    <div className="min-h-screen bg-black text-white">
      <Navigation />

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-3 text-purple-500">
            Schedule Your Free Google Meet Consultation
          </h1>
          <p className="text-xl text-gray-300">
            Pick a time that works for you—let's discuss your cabinet face-to-face
          </p>
        </div>

        {/* Single Card with Configuration + Calendar */}
        <div className="bg-gray-900 border border-purple-500/30 rounded-lg p-8">
          {cabinetConfig && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 text-purple-400">Your Custom Configuration</h2>
              
              <div className="grid md:grid-cols-2 gap-x-8 gap-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-400">Cabinet Type:</span>
                  <span className="font-semibold">{cabinetConfig.cabinetType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Computer:</span>
                  <span className="font-semibold">
                    {cabinetConfig.hasComputer ? "With Gaming Computer" : "Without Computer"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Buttons:</span>
                  <span className="font-semibold">{cabinetConfig.buttonType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Custom Artwork:</span>
                  <span className="font-semibold">
                    {cabinetConfig.hasCustomArtwork ? "Yes" : "No"}
                  </span>
                </div>
                {cabinetConfig.addons && cabinetConfig.addons.length > 0 && (
                  <div className="flex justify-between md:col-span-2">
                    <span className="text-gray-400">Add-ons:</span>
                    <span className="font-semibold">{cabinetConfig.addons.join(", ")}</span>
                  </div>
                )}
              </div>

              <div className="border-t border-purple-500/30 pt-4 mb-6">
                <div className="flex justify-between text-2xl font-bold text-purple-400">
                  <span>Starting Price:</span>
                  <span>${cabinetConfig.price.toLocaleString()}</span>
                </div>
                <p className="text-xs text-gray-400 mt-3">
                  Final pricing, shipping, and timeline will be discussed during your consultation
                </p>
              </div>

              <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-lg mb-8">
                <div className="flex items-start space-x-2">
                  <svg className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div className="text-sm text-blue-200">
                    <p className="font-semibold mb-1">What to expect:</p>
                    <ul className="text-blue-300 space-y-1">
                      <li>• 30-minute video call with Greg</li>
                      <li>• Review your configuration together</li>
                      <li>• Discuss artwork options and customization</li>
                      <li>• Get accurate shipping estimate</li>
                      <li>• Learn about financing if needed</li>
                      <li>• No pressure, just answers</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Calendar Section within same card */}
          <div className="border-t border-purple-500/30 pt-8">
            <div className="flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-purple-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <h2 className="text-2xl font-bold text-center">Choose Your Time</h2>
            </div>
            
            <p className="text-gray-300 mb-6 text-center">
              Select an available time slot below. You'll receive a Google Calendar invite with the Google Meet link instantly.
            </p>

            {/* Google Calendar Embed */}
            <div className="w-full" style={{ minHeight: "600px" }}>
              <iframe 
                src="https://calendar.app.google/7Lgz9HiWbvAXQV1RA"
                style={{ border: 0, width: "100%", height: "600px" }}
                frameBorder="0"
                scrolling="yes"
                title="Schedule a consultation with Greg"
              ></iframe>
            </div>

            <div className="mt-4 p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
              <p className="text-sm text-green-200 text-center">
                <strong>Instant confirmation:</strong> Once you book, you'll get a calendar invite with the Google Meet link—no waiting!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
