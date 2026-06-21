"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import ImageUploadField from "@/components/ImageUploadField";

type ServicesFormData = {
  title: string;
  subtitle: string;
};

export default function ServicesAdminPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [images, setImages] = useState<Record<string, string>>({});
  const [imageFiles, setImageFiles] = useState<Record<string, File>>({});

  const { register, handleSubmit, reset } = useForm<ServicesFormData>();

  useEffect(() => {
    fetch("/api/pages?slug=services")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.texts) {
          reset({
            title: data.texts.title || "What We Offer",
            subtitle: data.texts.subtitle || "From concept to construction, we provide comprehensive architectural services tailored to each project’s unique needs.",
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

  const onSubmit = async (data: ServicesFormData) => {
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
      }
    }

    const payload = {
      slug: "services",
      texts: data,
      images: finalImages
    };

    await fetch("/api/pages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setIsSaving(false);
    alert("Services page saved successfully!");
  };

  if (isLoading) return <div className="admin-card">Loading...</div>;

  return (
    <div className="admin-card">
      <h2>Services Page Content & Images</h2>
      <p style={{ color: "#6b7280", marginBottom: "20px" }}>
        Update the text and images displayed on the Services page.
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
          currentUrl={images.img1 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996dafbc198a20ec8b07c18_Values-Item-img-2.avif"} 
          onFileSelect={(f) => handleFileSelect("img1", f)} 
        />
        <ImageUploadField 
          label="Conceptual Design Image" 
          currentUrl={images.img2 || "https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img.jpg"} 
          onFileSelect={(f) => handleFileSelect("img2", f)} 
        />
        <ImageUploadField 
          label="Interior Architecture Image" 
          currentUrl={images.img3 || "https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69eedbff1798c0fa0d405_About-Two-Center.jpg"} 
          onFileSelect={(f) => handleFileSelect("img3", f)} 
        />
        <ImageUploadField 
          label="Urban Planning Image" 
          currentUrl={images.img4 || "https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69956596cd480933112bd1cb_Design.avif"} 
          onFileSelect={(f) => handleFileSelect("img4", f)} 
        />
        <ImageUploadField 
          label="Renovations Image" 
          currentUrl={images.img5 || "https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69f112afb6f947d5cfd19_About-Two-Right-img.jpg"} 
          onFileSelect={(f) => handleFileSelect("img5", f)} 
        />

        <button type="submit" className="admin-btn" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Services Page"}
        </button>
      </form>
    </div>
  );
}
