import React from "react";
import { MapPin, Phone, Clock } from "lucide-react";
import Footer from "../../components/footer/Footer";
import PagesHeroSection from "../../components/heroSection/PagesHeroSection";

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <PagesHeroSection title="Contact" />

      {/* Contact Section */}
      <section className="px-10 md:px-16 py-12">

        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-2">Get In Touch With Us</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            For More Information About Our Product & Services. Please Feel Free To Drop Us An Email. Our Staff Always Be
            There To Help You Out. Do Not Hesitate!
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#F9F1E7] rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">Address</h3>
                  <p className="text-gray-600">236 5th SE Avenue, New York NY10000, United States</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#F9F1E7] rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">Phone</h3>
                  <p className="text-gray-600">Mobile: (+84) 546-6789</p>
                  <p className="text-gray-600">Hotline: (+84) 456-6789</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-[#F9F1E7] rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-bold mb-2">Working Time</h3>
                  <p className="text-gray-600">Monday-Friday: 9:00 - 22:00</p>
                  <p className="text-gray-600">Saturday-Sunday: 9:00 - 21:00</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Your name
                </label>
                <input id="name" placeholder="Abc" className="w-full p-3 border rounded-lg" />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  Email address
                </label>
                <input id="email" type="email" placeholder="Abc@def.com" className="w-full p-3 border rounded-lg" />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  Subject
                </label>
                <input id="subject" placeholder="This is optional" className="w-full p-3 border rounded-lg" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  placeholder="Hi! I'd like to ask about"
                  className="w-full p-3 border rounded-lg min-h-[150px]"
                />
              </div>

              <button type="submit" className="w-full bg-[#B48C36] text-white py-3 rounded-lg font-semibold">
              Submit
            </button>

            </form>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
