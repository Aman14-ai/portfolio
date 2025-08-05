"use client";
import { Loader2 } from "lucide-react";
import React, { useState } from "react";

const Contact = ({ isDark }: { isDark: boolean }) => {
  const [name, setName] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [subject, setSubject] = useState("");
  const [text, setText] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async(e: React.FormEvent) => {
    setIsLoading(true)
    e.preventDefault();
    try {
        if(!name || !emailAddress || !subject || !text){
            console.log("Please fill all the fields");
            console.log(name , emailAddress , subject ,text)
            return;
        }
        console.log("In frontend")
        console.log(name , emailAddress , subject ,text)
        const res = await fetch("/api/send-mail", {
          method: "POST",
          body: JSON.stringify({ name, emailAddress, subject, text }),
          headers: {
            "Content-Type": "application/json",
          },
        });
        const data = await res.json();
        console.log(data)
        if (data.success) {
          alert("Message sent successfully!");
        } else {
          alert("Failed to send message.");
        }
        // clear form data
        setName("");
        setEmailAddress("");
        setSubject("");
        setText("");
    } catch (error) {
        console.log(error)
        
    }
    finally{
        setIsLoading(false)
    }

  };

  return (
    <section
      id="contact"
      className={`py-24 px-6 ${isDark ? "bg-slate-950" : "bg-white"}`}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-cyan-500 to-purple-500"></div>
            <span className="text-cyan-500 font-semibold">Contact Me</span>
            <div className="w-12 h-px bg-gradient-to-r from-purple-500 to-cyan-500"></div>
          </div>
          <h2
            className={`text-4xl lg:text-6xl font-bold mb-8 ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Let us
            <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
              {" "}
              Connect
            </span>
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="name"
                  className={`block text-sm font-medium mb-2 ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Your Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark
                      ? "bg-slate-900 border-slate-700 text-white focus:ring-cyan-500 focus:border-cyan-500"
                      : "bg-white text-slate-900 border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                  } focus:ring-2 focus:outline-none transition`}
                  placeholder="John Doe"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="emailAddress"
                  className={`block text-sm font-medium mb-2 ${
                    isDark ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="emailAdress"
                  value={emailAddress}
                  onChange={(e) => setEmailAddress(e.target.value)}
                  className={`w-full px-4 py-3 rounded-lg border ${
                    isDark
                      ? "bg-slate-900 border-slate-700 text-white focus:ring-cyan-500 focus:border-cyan-500"
                      : "bg-white text-slate-900 border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                  } focus:ring-2 focus:outline-none transition`}
                  placeholder="john@example.com"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="subject"
                className={`block text-sm font-medium mb-2 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Subject *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border ${
                  isDark
                    ? "bg-slate-900 border-slate-700 text-white focus:ring-cyan-500 focus:border-cyan-500"
                    : "bg-white text-slate-900 border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                } focus:ring-2 focus:outline-none transition`}
                placeholder="What's this about?"
                required
              />
            </div>

            <div>
              <label
                htmlFor="message"
                className={`block text-sm font-medium mb-2 ${
                  isDark ? "text-gray-300" : "text-gray-700"
                }`}
              >
                Your Message *
              </label>
              <textarea
                id="text"
                name="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border ${
                  isDark
                    ? "bg-slate-900 border-slate-700 text-white focus:ring-cyan-500 focus:border-cyan-500"
                    : "bg-white text-slate-900 border-gray-300 focus:ring-purple-500 focus:border-purple-500"
                } focus:ring-2 focus:outline-none transition`}
                placeholder="Hello, I'd like to talk about..."
                required
              ></textarea>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                onSubmit={handleSubmit}
                className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-medium py-3 px-6 rounded-lg hover:opacity-90 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500"
              >
                {!isLoading ? "Send Message" : <span className="flex items-center justify-center gap-2">Sending...<Loader2 className="animate-spin"/></span>}
              </button>
            </div>
          </form>

          <div
            className={`mt-12 text-center ${
              isDark ? "text-gray-400" : "text-gray-600"
            }`}
          >
            <p>Alternatively, you can reach me directly at:</p>
            <div className="flex justify-center space-x-6 mt-4">
              <a
                href="mailto:hello@example.com"
                className="text-cyan-500 hover:text-cyan-400 transition"
              >
                amansachi2005@gmail.com
              </a>
              <span className={isDark ? "text-gray-600" : "text-gray-400"}>
                |
              </span>
              <a
                href="tel:+1234567890"
                className="text-purple-500 hover:text-purple-400 transition"
              >
                +91 9931907281
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
