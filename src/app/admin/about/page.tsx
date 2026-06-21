"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import ImageUploadField from "@/components/ImageUploadField";

type AboutFormData = {
  title: string;
  subtitle: string;
  philosophyTitle: string;
  philosophyHeading: string;
  philosophyText1: string;
  philosophyText2: string;
  expYears: string;
  expYearsLabel: string;
  expMembers: string;
  expMembersLabel: string;
  expClients: string;
  expClientsLabel: string;
  // Values section
  valuesSectionLabel1: string;
  valuesSectionLabel2: string;
  valuesSectionLabel3: string;
  valuesSectionLabel4: string;
  value1Title: string;
  value1Text: string;
  value2Title: string;
  value3Title: string;
  value4Title: string;
  // CTA
  ctaTitle: string;
  ctaButton: string;
  // Team heading
  teamSectionLabel: string;
  teamSectionHeading: string;
};

export default function AboutAdminPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [images, setImages] = useState<Record<string, string>>({});
  const [imageFiles, setImageFiles] = useState<Record<string, File>>({});

  const { register, handleSubmit, reset } = useForm<AboutFormData>();

  useEffect(() => {
    fetch("/api/pages?slug=about")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.texts) {
          reset({
            title: data.texts.title || "About Our Firm",
            subtitle: data.texts.subtitle || "A passionate team of architects and designers dedicated to crafting impactful spaces through creativity, collaboration.",
            philosophyTitle: data.texts.philosophyTitle || "Our Philosophy",
            philosophyHeading: data.texts.philosophyHeading || "Design with Purpose, Build with Integrity",
            philosophyText1: data.texts.philosophyText1 || "At Optik, we believe architecture should improve lives, respect the environment, and tell a story.",
            philosophyText2: data.texts.philosophyText2 || "Our mission is to create purposeful, innovative, and enduring spaces through a process that values collaboration, creativity, and sustainability.",
            expYears: data.texts.expYears || "17",
            expYearsLabel: data.texts.expYearsLabel || "Years of experience",
            expMembers: data.texts.expMembers || "67+",
            expMembersLabel: data.texts.expMembersLabel || "Expert members",
            expClients: data.texts.expClients || "1M+",
            expClientsLabel: data.texts.expClientsLabel || "Fully satisfied clients",
            valuesSectionLabel1: data.texts.valuesSectionLabel1 || "Built on",
            valuesSectionLabel2: data.texts.valuesSectionLabel2 || "What Sets Us Apart",
            valuesSectionLabel3: data.texts.valuesSectionLabel3 || "Values, Defined",
            valuesSectionLabel4: data.texts.valuesSectionLabel4 || "by Excellence",
            value1Title: data.texts.value1Title || "Human Centered Design",
            value1Text: data.texts.value1Text || "We believe great architecture starts with understanding how people live, work, and interact. Our designs enhance comfort, usability",
            value2Title: data.texts.value2Title || "Sustainability Driven Approach",
            value3Title: data.texts.value3Title || "Collaborative Process",
            value4Title: data.texts.value4Title || "Award-Winning Excellence",
            ctaTitle: data.texts.ctaTitle || "Let's Build Something Extraordinary",
            ctaButton: data.texts.ctaButton || "Book a Consultation",
            teamSectionLabel: data.texts.teamSectionLabel || "Our People",
            teamSectionHeading: data.texts.teamSectionHeading || "Meet Our Team",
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

  const onSubmit = async (data: AboutFormData) => {
    setIsSaving(true);
    
    let finalImages = { ...images };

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
      slug: "about",
      texts: data,
      images: finalImages
    };

    const res = await fetch("/api/pages", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setIsSaving(false);
    if (res.ok) {
      alert("About page saved successfully!");
    } else {
      alert("Failed to save. Please try again.");
    }
  };

  if (isLoading) return <div className="admin-card">Loading...</div>;

  return (
    <div className="admin-card">
      <h2>About Page Content &amp; Images</h2>
      <p style={{ color: "#6b7280", marginBottom: "20px" }}>
        Update all text and images displayed on the About page.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* ── Hero Section ── */}
        <h3>Hero Section</h3>
        <div className="admin-form-group">
          <label>Page Title</label>
          <input className="admin-input" {...register("title")} />
        </div>
        <div className="admin-form-group">
          <label>Page Subtitle</label>
          <textarea className="admin-textarea" {...register("subtitle")} />
        </div>
        <ImageUploadField
          label="Hero Right Image"
          currentUrl={images.img1 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996b9f232fb8cdb13e5af07_About-Page-Title-img.avif"}
          onFileSelect={(f) => handleFileSelect("img1", f)}
        />

        <hr style={{ margin: "30px 0", borderColor: "#e5e7eb" }} />

        {/* ── Philosophy Section ── */}
        <h3>Philosophy Section</h3>
        <div className="admin-form-group">
          <label>Philosophy Label (small text)</label>
          <input className="admin-input" {...register("philosophyTitle")} />
        </div>
        <div className="admin-form-group">
          <label>Philosophy Main Heading</label>
          <input className="admin-input" {...register("philosophyHeading")} />
        </div>
        <div className="admin-form-group">
          <label>Philosophy Text (left column)</label>
          <textarea className="admin-textarea" {...register("philosophyText1")} />
        </div>

        <h4 style={{ marginTop: "1rem", marginBottom: "0.5rem" }}>Statistics</h4>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }}>
          <div className="admin-form-group">
            <label>Stat 1 — Number</label>
            <input className="admin-input" {...register("expYears")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 1 — Label</label>
            <input className="admin-input" {...register("expYearsLabel")} />
          </div>
          <div style={{ display: "none" }} />

          <div className="admin-form-group">
            <label>Stat 2 — Number</label>
            <input className="admin-input" {...register("expMembers")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 2 — Label</label>
            <input className="admin-input" {...register("expMembersLabel")} />
          </div>
          <div style={{ display: "none" }} />

          <div className="admin-form-group">
            <label>Stat 3 — Number</label>
            <input className="admin-input" {...register("expClients")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 3 — Label</label>
            <input className="admin-input" {...register("expClientsLabel")} />
          </div>
        </div>

        <ImageUploadField
          label="Philosophy Center Image"
          currentUrl={images.img2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996bd5991cf307d0ba0218a_About-Two-Center.avif"}
          onFileSelect={(f) => handleFileSelect("img2", f)}
        />
        <div className="admin-form-group">
          <label>Philosophy Text (right column)</label>
          <textarea className="admin-textarea" {...register("philosophyText2")} />
        </div>
        <ImageUploadField
          label="Philosophy Right Image"
          currentUrl={images.img3 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996be647742e88d54222596_About-Two-Right-img.avif"}
          onFileSelect={(f) => handleFileSelect("img3", f)}
        />

        <hr style={{ margin: "30px 0", borderColor: "#e5e7eb" }} />

        {/* ── Values Section ── */}
        <h3>Values Section</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div className="admin-form-group">
            <label>Section Heading Part 1</label>
            <input className="admin-input" {...register("valuesSectionLabel1")} />
          </div>
          <div className="admin-form-group">
            <label>Section Tag (small label)</label>
            <input className="admin-input" {...register("valuesSectionLabel2")} />
          </div>
          <div className="admin-form-group">
            <label>Section Heading Part 2</label>
            <input className="admin-input" {...register("valuesSectionLabel3")} />
          </div>
          <div className="admin-form-group">
            <label>Section Heading Part 3</label>
            <input className="admin-input" {...register("valuesSectionLabel4")} />
          </div>
        </div>

        <h4 style={{ marginTop: "1rem", marginBottom: "1rem" }}>Value Cards</h4>

        <div className="admin-form-group">
          <label>Value 1 — Title (text card)</label>
          <input className="admin-input" {...register("value1Title")} />
        </div>
        <div className="admin-form-group">
          <label>Value 1 — Text</label>
          <textarea className="admin-textarea" {...register("value1Text")} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div>
            <div className="admin-form-group">
              <label>Value 2 — Title (Sustainability image card)</label>
              <input className="admin-input" {...register("value2Title")} />
            </div>
            <ImageUploadField
              label="Value 2 — Image"
              currentUrl={images.img4 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996d5ff4cb8277e678f9a35_Values-Item-img.avif"}
              onFileSelect={(f) => handleFileSelect("img4", f)}
            />
          </div>
          <div>
            <div className="admin-form-group">
              <label>Value 3 — Title (Collaboration image card)</label>
              <input className="admin-input" {...register("value3Title")} />
            </div>
            <ImageUploadField
              label="Value 3 — Image"
              currentUrl={images.img5 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996dafbc198a20ec8b07c18_Values-Item-img-2.avif"}
              onFileSelect={(f) => handleFileSelect("img5", f)}
            />
          </div>
        </div>

        <div className="admin-form-group">
          <label>Value 4 — Title (Excellence image card)</label>
          <input className="admin-input" {...register("value4Title")} />
        </div>
        <ImageUploadField
          label="Value 4 — Image"
          currentUrl={images.img6 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996db318a2817464bf15622_Values-Item-img-3.avif"}
          onFileSelect={(f) => handleFileSelect("img6", f)}
        />

        <hr style={{ margin: "30px 0", borderColor: "#e5e7eb" }} />

        {/* ── Team Heading ── */}
        <h3>Team Section Heading</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
          <div className="admin-form-group">
            <label>Team Label (small text above heading)</label>
            <input className="admin-input" {...register("teamSectionLabel")} />
          </div>
          <div className="admin-form-group">
            <label>Team Heading</label>
            <input className="admin-input" {...register("teamSectionHeading")} />
          </div>
        </div>

        <hr style={{ margin: "30px 0", borderColor: "#e5e7eb" }} />

        {/* ── CTA Section ── */}
        <h3>CTA Banner (bottom of page)</h3>
        <div className="admin-form-group">
          <label>CTA Heading</label>
          <input className="admin-input" {...register("ctaTitle")} />
        </div>
        <div className="admin-form-group">
          <label>CTA Button Text</label>
          <input className="admin-input" {...register("ctaButton")} />
        </div>

        <hr style={{ margin: "30px 0", borderColor: "#e5e7eb" }} />

        <p style={{ color: "#6b7280", fontSize: "14px", marginBottom: "12px" }}>
          💡 <strong>Team members</strong> are managed separately under <strong>Admin → Team Members</strong>.
        </p>

        <button type="submit" className="admin-btn" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save About Page"}
        </button>
      </form>
    </div>
  );
}
