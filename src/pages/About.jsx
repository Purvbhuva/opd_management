import React from "react";
import { assets } from "../assets/assets";

function About() {
  return (
    <div className="px-8 md:px-20 py-12 text-gray-800">
      {/* About Section */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-semibold">
          ABOUT <span className="text-blue-600">US</span>
        </h2>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-10">
        {/* Left Image */}
        <div className="md:w-1/2">
          <img
            src={assets.about_image}
            alt="About Us"
            className="rounded-2xl shadow-lg w-full object-cover"
          />
        </div>

        {/* Right Content */}
        <div className="md:w-1/2 space-y-4">
          <p className="leading-relaxed">
            Welcome to <b>Prescripto</b>, your trusted partner in managing your
            healthcare needs conveniently and efficiently. At Prescripto, we
            understand the challenges individuals face when it comes to
            scheduling doctor appointments and managing their health records.
          </p>

          <p className="leading-relaxed">
            Prescripto is committed to excellence in healthcare technology. We
            continuously strive to enhance our platform, integrating the latest
            advancements to improve user experience and deliver superior
            service. Whether you’re booking your first appointment or managing
            ongoing care, Prescripto is here to support you every step of the
            way.
          </p>

          <div>
            <h3 className="text-lg font-semibold mt-4 uppercase text-blue-600">
              Our Vision
            </h3>
            <p className="leading-relaxed">
              Our vision at Prescripto is to create a seamless healthcare
              experience for every user. We aim to bridge the gap between
              patients and healthcare providers, making it easier for you to
              access the care you need, when you need it.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="text-center mt-16">
        <h2 className="text-3xl font-semibold">
          WHY <span className="text-blue-600">CHOOSE US</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8 mt-10">
        <div className="border rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">EFFICIENCY</h3>
          <p className="text-gray-600">
            Streamlined appointment scheduling that fits into your busy
            lifestyle.
          </p>
        </div>

        <div className="border rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">CONVENIENCE</h3>
          <p className="text-gray-600">
            Access to a network of trusted healthcare professionals in your
            area.
          </p>
        </div>

        <div className="border rounded-2xl p-6 shadow-sm hover:shadow-md transition">
          <h3 className="text-lg font-semibold mb-2">PERSONALIZATION</h3>
          <p className="text-gray-600">
            Tailored recommendations and reminders to help you stay on top of
            your health.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
