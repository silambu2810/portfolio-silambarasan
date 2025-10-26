import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contactus = () => {
    const form = useRef();
    const [status, setStatus] = useState("");

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus("Sending...");

        emailjs
            .sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                form.current,
                import.meta.env.VITE_EMAILJS_PUBLIC_KEY
            )
            .then(
                (result) => {
                    console.log("Email sent:", result.text);
                    setStatus("✅ Message sent successfully!");
                    form.current.reset();
                },
                (error) => {
                    console.error("EmailJS Error:", error);
                    setStatus("❌ Failed to send message.");
                }
            );
    };

    return (
        <div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-12 shadow-xl hover:shadow-2xl transition-shadow duration-300 w-full max-w-lg mx-auto mt-10 sm:mt-0"
        >
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-6 sm:mb-8 text-center">
                Contact Us
            </h2>

            <form ref={form} onSubmit={sendEmail} className="space-y-5">
                <div>
                    <label className="block text-gray-700 font-medium mb-1">Name:</label>
                    <input
                        type="text"
                        name="from_name"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-1">Email:</label>
                    <input
                        type="email"
                        name="from_email"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-1">Subject:</label>
                    <input
                        type="text"
                        name="subject"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-1">Message:</label>
                    <textarea
                        name="message"
                        rows="5"
                        required
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                    ></textarea>
                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2.5 rounded-lg transition duration-300"
                >
                    Send
                </button>
            </form>

            {status && (
                <p className="mt-4 text-center text-green-600 font-medium">{status}</p>
            )}
        </div>


    );
};

export default Contactus;
