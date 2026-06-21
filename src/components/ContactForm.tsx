"use client";

import { useState } from "react";

export default function ContactForm({ companyPhone }: { companyPhone: string }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    comment: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clean the phone number (remove spaces and non-digit characters except +)
    // If the CMS didn't provide a valid number, we fall back to empty
    const targetPhone = (companyPhone || "").replace(/[^\d+]/g, '');
    
    // Construct the message
    const message = `*New Contact Form Inquiry*
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone}

*Message:*
${formData.comment}`;

    // Create the wa.me link
    const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
    
    // Open in a new tab
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div className="contanct-form w-form">
      <form onSubmit={handleSubmit} id="email-form" className="contanct-form-wrap">
        <div className="contanct-form-input-wrap">
          <input 
            className="contanct-form-input w-input" 
            maxLength={256} 
            name="name" 
            placeholder="Full name *" 
            type="text" 
            required 
            value={formData.name}
            onChange={handleChange}
          />
          <input 
            className="contanct-form-input w-input" 
            maxLength={256} 
            name="email" 
            placeholder="Email *" 
            type="email" 
            required 
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="contanct-form-input-wrap">
          <input 
            className="contanct-form-input w-input" 
            maxLength={256} 
            name="phone" 
            placeholder="Phone number *" 
            type="tel" 
            required 
            value={formData.phone}
            onChange={handleChange}
          />
        </div>
        <div className="contanct-form-input-wrap">
          <textarea 
            name="comment" 
            maxLength={5000} 
            placeholder="Your comment *" 
            required 
            className="contanct-form-input _02 w-input" 
            value={formData.comment}
            onChange={handleChange}
          />
        </div>
        <div className="contanct-form-btn-wrap">
          <div className="message-btn-wrap">
            <button type="submit" className="message w-button">
              Send via WhatsApp
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
