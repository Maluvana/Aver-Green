import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, TrendingUp, ShieldCheck, Users, MessageCircle } from "lucide-react";

// ================= CONFIG =================
const brokerLink = "https://track.gowt.me/visit/?bta=62104&brand=weltrade";
const whatsappNumber = "27684639995";
const contactEmail = "mosesngwenya2@gmail.com";
const brandName = "Aver Green";

// ================= NAVBAR =================
function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 border-b border-gray-800">
      <h1 className="text-2xl font-bold">{brandName}</h1>
      <div className="space-x-6 text-sm">
        <Link to="/" className="hover:text-blue-400">Home</Link>
        <Link to="/services" className="hover:text-blue-400">Services</Link>
        <Link to="/contact" className="hover:text-blue-400">Contact</Link>
      </div>
    </nav>
  );
}

// ================= WHATSAPP FLOAT BUTTON =================
function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${whatsappNumber}`}
      target="_blank"
      className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-600 p-4 rounded-full shadow-lg"
    >
      <MessageCircle />
    </a>
  );
}

// ================= HOME PAGE =================
function Home() {
  return (
    <div className="px-8 py-20 text-center max-w-5xl mx-auto">
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-bold mb-6"
      >
        Professional Forex Services
      </motion.h2>

      <p className="text-gray-300 text-lg mb-10">
        Helping traders access global markets with trusted broker partnerships, guidance, and support.
      </p>

      <Button
        className="text-lg px-8 py-6 rounded-2xl"
        onClick={() => window.open(brokerLink, "_blank")}
      >
        Start Trading With Our Broker
      </Button>
    </div>
  );
}

// ================= SERVICES PAGE =================
function Services() {
  return (
    <div className="px-8 py-20">
      <h3 className="text-3xl font-bold text-center mb-16">Our Services</h3>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <Card className="bg-gray-950 border-gray-800 rounded-2xl">
          <CardContent className="p-8">
            <TrendingUp className="mb-4" />
            <h4 className="text-xl font-semibold mb-3">Forex Guidance</h4>
            <p className="text-gray-400">
              Market guidance, trading basics, and platform support.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-950 border-gray-800 rounded-2xl">
          <CardContent className="p-8">
            <Users className="mb-4" />
            <h4 className="text-xl font-semibold mb-3">Client Support</h4>
            <p className="text-gray-400">
              Account setup help and broker onboarding assistance.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-950 border-gray-800 rounded-2xl">
          <CardContent className="p-8">
            <ShieldCheck className="mb-4" />
            <h4 className="text-xl font-semibold mb-3">Trusted Broker Access</h4>
            <p className="text-gray-400">
              Work with reliable, regulated brokers through our partnership.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="text-center mt-16">
        <Button
          className="text-lg px-8 py-6 rounded-2xl"
          onClick={() => window.open(brokerLink, "_blank")}
        >
          Open Trading Account
        </Button>
      </div>
    </div>
  );
}

// ================= CONTACT + LEAD FORM =================
function Contact() {
  return (
    <div className="px-8 py-20 max-w-xl mx-auto text-center">
      <h3 className="text-3xl font-bold mb-8">Contact Us</h3>

      <Card className="bg-gray-950 border-gray-800 rounded-2xl mb-8">
        <CardContent className="p-8">
          <Mail className="mx-auto mb-4" />
          <p className="text-gray-400 mb-2">Email</p>
          <p className="font-semibold">{contactEmail}</p>
        </CardContent>
      </Card>

      {/* SIMPLE LEAD FORM */}
      <Card className="bg-gray-950 border-gray-800 rounded-2xl">
        <CardContent className="p-8">
          <h4 className="text-xl font-semibold mb-6">Get Started</h4>

          <form className="space-y-4">
            <input
              className="w-full p-3 rounded bg-gray-900 border border-gray-700"
              placeholder="Full Name"
            />
            <input
              className="w-full p-3 rounded bg-gray-900 border border-gray-700"
              placeholder="Email"
            />
            <input
              className="w-full p-3 rounded bg-gray-900 border border-gray-700"
              placeholder="Phone / WhatsApp"
            />

            <Button className="w-full">
              Submit
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}

// ================= FOOTER =================
function Footer() {
  return (
    <footer className="text-center py-8 text-gray-500 text-sm border-t border-gray-800">
      © {new Date().getFullYear()} {brandName}. All rights reserved.
    </footer>
  );
}

// ================= MAIN APP =================
export default function ForexWebsite() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950 text-white">
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}
