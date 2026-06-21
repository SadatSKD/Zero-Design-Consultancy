"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import ImageUploadField from "@/components/ImageUploadField";

type ContactFormData = {
  title: string;
  subtitle: string;
  contactTitle: string;
  office1Name: string;
  office1Address: string;
  office1Phone: string;
  office1Email: string;

  office2Name: string;
  office2Address: string;
  office2Phone: string;
  office2Email: string;
};

export default function ContactAdminPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [images, setImages] = useState<Record<string, string>>({});
  const [imageFiles, setImageFiles] = useState<Record<string, File>>({});

  const { register, handleSubmit, reset } = useForm<ContactFormData>();

  useEffect(() => {
    fetch("/api/pages?slug=contact")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.texts) {
          reset({
            title: data.texts.title || "Connect With Us",
            subtitle: data.texts.subtitle || "We’re here to answer your questions, discuss your ideas, or help you start your next architectural journey.",
            contactTitle: data.texts.contactTitle || "Contact us our offices around the world.",
            office1Name: data.texts.office1Name || "Office 1",
            office1Address: data.texts.office1Address || "212 King Street West, 6th Floor, Toronto (Ontario)",
            office1Phone: data.texts.office1Phone || "+44 20 7946 0958",
            office1Email: data.texts.office1Email || "contact@optik.com",

            office2Name: data.texts.office2Name || "Office 2",
            office2Address: data.texts.office2Address || "212 King Street West, 6th Floor, Toronto (Ontario)",
            office2Phone: data.texts.office2Phone || "+44 20 7946 0958",
            office2Email: data.texts.office2Email || "contact@optik.com",
          });
        }
        if (data && data.images) {
          setImages(data.images);
        }
        setIsLoading(false);
      });
  }, [reset]);

  const handleFileSelect = (key: string, file: File | null) => {
    setImageFiles(prev => {
      const newFiles = { ...prev };
      if (file) newFiles[key] = file;
      else delete newFiles[key];
      return newFiles;
    });
  };

  const onSubmit = async (data: ContactFormData) => {
    setIsSaving(true);
    
    let finalImages = { ...images };

    // Upload new images
    for (const [key, file] of Object.entries(imageFiles)) {
      const formData = new FormData();
      formData.append("file", file);
      const uploadRes = await fetch("/api/upload", { method: "POST", body: formData });
      if (uploadRes.ok) {
        const uploadData = await uploadRes.json();
        finalImages[key] = uploadData.secure_url;
      } else {
        alert("Failed to upload an image.");
        setIsSaving(false);
        return;
      }
    }

    const payload = {
      slug: "contact",
      texts: data,
      images: finalImages
    };

    await fetch("/api/pages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setIsSaving(false);
    alert("Contact page saved successfully!");
  };

  if (isLoading) return <div className="admin-card">Loading...</div>;

  return (
    <div className="admin-card">
      <h2>Contact Page Content & Images</h2>
      <p style={{ color: "#6b7280", marginBottom: "20px" }}>
        Update the text and images displayed on the Contact page.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="admin-form-group">
          <label>Page Title</label>
          <input className="admin-input" {...register("title")} />
        </div>

        <div className="admin-form-group">
          <label>Page Subtitle</label>
          <textarea className="admin-textarea" {...register("subtitle")} />
        </div>

        <ImageUploadField 
          label="Header Image" 
          currentUrl={images.img1 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699888294a6193ea2f82191d_contact-img.avif"} 
          onFileSelect={(f) => handleFileSelect("img1", f)} 
        />

        <div className="admin-form-group">
          <label>Contact Section Title</label>
          <input className="admin-input" {...register("contactTitle")} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <div>
            <h4 style={{ marginBottom: '10px' }}>Office 1 Details</h4>
            <div className="admin-form-group">
              <label>Office Name</label>
              <input className="admin-input" {...register("office1Name")} />
            </div>
            <div className="admin-form-group">
              <label>Office Address</label>
              <input className="admin-input" {...register("office1Address")} />
            </div>
            <div className="admin-form-group">
              <label>Office Phone</label>
              <input className="admin-input" {...register("office1Phone")} />
            </div>
            <div className="admin-form-group">
              <label>Office Email</label>
              <input className="admin-input" {...register("office1Email")} />
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: '10px' }}>Office 2 Details</h4>
            <div className="admin-form-group">
              <label>Office Name</label>
              <input className="admin-input" {...register("office2Name")} />
            </div>
            <div className="admin-form-group">
              <label>Office Address</label>
              <input className="admin-input" {...register("office2Address")} />
            </div>
            <div className="admin-form-group">
              <label>Office Phone</label>
              <input className="admin-input" {...register("office2Phone")} />
            </div>
            <div className="admin-form-group">
              <label>Office Email</label>
              <input className="admin-input" {...register("office2Email")} />
            </div>
          </div>
        </div>

        <ImageUploadField 
          label="Contact Bottom Image" 
          currentUrl={images.img2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699930f3f3d8a2f9bb6f9406_house-is-designed-by-architect%20(1)%201.avif"} 
          onFileSelect={(f) => handleFileSelect("img2", f)} 
        />

        <button type="submit" className="admin-btn" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Contact Page"}
        </button>
      </form>
    </div>
  );
}
