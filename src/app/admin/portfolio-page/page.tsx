"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";

type PortfolioPageFormData = {
  title: string;
  subtitle: string;
};

export default function PortfolioPageAdmin() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [existingImages, setExistingImages] = useState<Record<string, string>>({});

  const { register, handleSubmit, reset } = useForm<PortfolioPageFormData>();

  useEffect(() => {
    fetch("/api/pages?slug=portfolio")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.texts) {
          reset({
            title: data.texts.title || "All Projects",
            subtitle: data.texts.subtitle || "Explore our complete collection of architectural masterpieces.",
          });
        } else {
          reset({
            title: "All Projects",
            subtitle: "Explore our complete collection of architectural masterpieces.",
          });
        }
        if (data && data.images) {
          setExistingImages(data.images);
        }
        setIsLoading(false);
      });
  }, [reset]);

  const onSubmit = async (data: PortfolioPageFormData) => {
    setIsSaving(true);
    
    const payload = {
      slug: "portfolio",
      texts: data,
      images: existingImages  // Preserve any existing images — don't wipe them with {}
    };

    await fetch("/api/pages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setIsSaving(false);
    alert("Portfolio page settings saved successfully!");
  };

  if (isLoading) return <div className="admin-card">Loading...</div>;

  return (
    <div className="admin-card">
      <h2>Portfolio Page Header Settings</h2>
      <p style={{ color: "#6b7280", marginBottom: "20px" }}>
        Update the text displayed at the top of the All Projects (/portfolio) page.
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

        <button type="submit" className="admin-btn" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Portfolio Page Settings"}
        </button>
      </form>
    </div>
  );
}
