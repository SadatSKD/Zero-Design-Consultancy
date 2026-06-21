"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import ImageUploadField from "@/components/ImageUploadField";

type SettingsFormData = {
  phoneNumber: string;
  email: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutSubtitle: string;
  aboutTitle: string;
  aboutButtonText: string;
  aboutButtonLink: string;
  aboutStat1Num: string;
  aboutStat1Text: string;
  aboutStat2Num: string;
  aboutStat2Text: string;
  aboutStat3Num: string;
  aboutStat3Text: string;
  aboutText: string;
  partnerText: string;
  footerAddress: string;
  footerFacebook: string;
  footerLinkedin: string;
  footerCopyrightText: string;
  serviceText: string;
  insightsLabel: string;
  insightsTitle1: string;
  insightsTitle2: string;
  insightsTitle3: string;
  insight1Date: string;
  insight1Tag: string;
  insight1Link: string;
  insight1Title: string;
  insight2Date: string;
  insight2Tag: string;
  insight2Link: string;
  insight2Title: string;
  insight3Date: string;
  insight3Tag: string;
  insight3Link: string;
  insight3Title: string;
};

export default function SettingsAdminPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Default images to display
  const [heroImageUrl, setHeroImageUrl] = useState("");
  const [mainLogoUrl, setMainLogoUrl] = useState("");
  const [footerLargeLogoUrl, setFooterLargeLogoUrl] = useState("");
  const [footerImageUrl, setFooterImageUrl] = useState("");
  const [homeImages, setHomeImages] = useState<Record<string, string>>({});
  const [partnerLogos, setPartnerLogos] = useState<string[]>([]);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);

  // Files to upload
  const [heroImageFile, setHeroImageFile] = useState<File | null>(null);
  const [mainLogoFile, setMainLogoFile] = useState<File | null>(null);
  const [footerLargeLogoFile, setFooterLargeLogoFile] = useState<File | null>(null);
  const [footerImageFile, setFooterImageFile] = useState<File | null>(null);
  const [imageFiles, setImageFiles] = useState<Record<string, File>>({});

  const { register, handleSubmit, reset } = useForm<SettingsFormData>();

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          reset({
            phoneNumber: data.phoneNumber,
            email: data.email,
            heroTitle: data.heroTitle,
            heroSubtitle: data.heroSubtitle,
            aboutSubtitle: data.aboutSubtitle || "About us",
            aboutTitle: data.aboutTitle || "We are expert in house and office cleaning!",
            aboutText: data.aboutText,
            aboutButtonText: data.aboutButtonText || "More about us",
            aboutButtonLink: data.aboutButtonLink || "/about",
            aboutStat1Num: data.aboutStat1Num || "17",
            aboutStat1Text: data.aboutStat1Text || "Years of experience",
            aboutStat2Num: data.aboutStat2Num || "67+",
            aboutStat2Text: data.aboutStat2Text || "Expert members",
            aboutStat3Num: data.aboutStat3Num || "1M+",
            aboutStat3Text: data.aboutStat3Text || "Fully satisfied clients",
            partnerText: data.partnerText || "Where architecture meets innovation and craftsmanship",
            footerAddress: data.footerAddress || "375 Greenfield Avenue, New Yerok, YK 12134, United Kingdom",
            footerFacebook: data.footerFacebook || "https://www.facebook.com/",
            footerLinkedin: data.footerLinkedin || "https://www.linkedin.com/",
            footerCopyrightText: data.footerCopyrightText || "© 2026 Optik , All Rights Reserved",
            serviceText: data.serviceText || "We believe in creating meaningful, lasting connections through digital innovation whether it's",
            insightsLabel: data.insightsLabel || "Insights",
            insightsTitle1: data.insightsTitle1 || "Latest",
            insightsTitle2: data.insightsTitle2 || "Thought from",
            insightsTitle3: data.insightsTitle3 || "The Studio",
            insight1Date: data.insight1Date || "October 5, 2026",
            insight1Tag: data.insight1Tag || "Architecture",
            insight1Link: data.insight1Link || "/blog/top-5-modern-architecture-trends-in-2025",
            insight1Title: data.insight1Title || "Top 5 Modern Architecture Trends in 2025",
            insight2Date: data.insight2Date || "October 4, 2026",
            insight2Tag: data.insight2Tag || "Wellbeing",
            insight2Link: data.insight2Link || "/blog/how-architecture-impacts-mental-wellbeing",
            insight2Title: data.insight2Title || "How Architecture Impacts Mental Wellbeing",
            insight3Date: data.insight3Date || "October 3, 2026",
            insight3Tag: data.insight3Tag || "Award",
            insight3Link: data.insight3Link || "/blog/the-story-of-our-award-winning-project",
            insight3Title: data.insight3Title || "The Story of Our Award Winning Project",
          });
          setHeroImageUrl(data.heroImageUrl || "");
          setMainLogoUrl(data.mainLogoUrl || "");
          setFooterLargeLogoUrl(data.footerLargeLogoUrl || "");
          setFooterImageUrl(data.footerImage || "");
          setHomeImages(data.homeImages || {});
          setPartnerLogos(data.partnerLogos || [
            "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe83_53b94486f4808bb9b484e0b25de1e292_patner-1.svg",
            "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe82_3d87d137dc70438002daaf012ef1be17_patner-2.svg",
            "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe81_507850aaae064eb03cb3d77f53daa79e_patner-3.svg",
            "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe80_8299b88e099b6ba01d8abd0fd65967d8_patner-4.svg",
            "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe8a_aba6800ed92084740add3665d0df9059_pat-5.svg"
          ]);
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

  const handleAddPartnerLogo = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploadingLogo(true);
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    if (res.ok) {
      const uploadData = await res.json();
      setPartnerLogos(prev => [...prev, uploadData.secure_url]);
    } else {
      alert("Failed to upload logo.");
    }
    setIsUploadingLogo(false);
  };

  const removePartnerLogo = (index: number) => {
    setPartnerLogos(prev => prev.filter((_, i) => i !== index));
  };

  const onSubmit = async (data: SettingsFormData) => {
    setIsSaving(true);

    let finalHeroUrl = heroImageUrl;
    if (heroImageFile) {
      const formData = new FormData();
      formData.append("file", heroImageFile);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (res.ok) {
        const uploadData = await res.json();
        finalHeroUrl = uploadData.secure_url;
      } else {
        alert("Failed to upload Hero Image");
        setIsSaving(false);
        return;
      }
    }

    let finalMainLogoUrl = mainLogoUrl;
    if (mainLogoFile) {
      const formData = new FormData();
      formData.append("file", mainLogoFile);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (res.ok) finalMainLogoUrl = (await res.json()).secure_url;
      else {
        alert("Failed to upload Main Logo");
        setIsSaving(false);
        return;
      }
    }

    let finalFooterLargeLogoUrl = footerLargeLogoUrl;
    if (footerLargeLogoFile) {
      const formData = new FormData();
      formData.append("file", footerLargeLogoFile);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (res.ok) finalFooterLargeLogoUrl = (await res.json()).secure_url;
      else {
        alert("Failed to upload Footer Large Logo");
        setIsSaving(false);
        return;
      }
    }

    let finalFooterImage = footerImageUrl;
    if (footerImageFile) {
      const formData = new FormData();
      formData.append("file", footerImageFile);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (res.ok) finalFooterImage = (await res.json()).secure_url;
      else {
        alert("Failed to upload Footer Side Image");
        setIsSaving(false);
        return;
      }
    }

    let finalHomeImages = { ...homeImages };
    for (const [key, file] of Object.entries(imageFiles)) {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      if (res.ok) {
        const uploadData = await res.json();
        finalHomeImages[key] = uploadData.secure_url;
      } else {
        alert("Failed to upload one of the home images");
        setIsSaving(false);
        return;
      }
    }

    const payload = { 
      ...data, 
      heroImageUrl: finalHeroUrl,
      mainLogoUrl: finalMainLogoUrl,
      footerLargeLogoUrl: finalFooterLargeLogoUrl,
      footerImage: finalFooterImage,
      homeImages: finalHomeImages,
      partnerLogos: partnerLogos
    };

    const res = await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setIsSaving(false);
    if (res.ok) {
      alert("Settings saved successfully!");
    } else {
      alert("Failed to save settings. Please try again.");
    }
  };

  if (isLoading) return <div className="admin-card">Loading...</div>;

  return (
    <div className="admin-card">
      <h2>Global Site Settings & Home Images</h2>
      <p style={{ color: "#6b7280", marginBottom: "20px" }}>
        Update the contact details and main home section content here.
      </p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <ImageUploadField 
          label="Main Global Logo (Header & Footer)" 
          currentUrl={mainLogoUrl || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6993e87e5c9fb7ab98b7c968_16fbc52c8b926ebab0f096f301c66ee9_logo.svg"} 
          onFileSelect={setMainLogoFile} 
        />

        <hr style={{ margin: "40px 0", borderColor: "#e5e7eb" }} />

        <h3>Contact & Header Details</h3>
        <div className="admin-form-group">
          <label>Phone Number</label>
          <input className="admin-input" {...register("phoneNumber")} />
        </div>

        <div className="admin-form-group">
          <label>Email Address</label>
          <input className="admin-input" type="email" {...register("email")} />
        </div>

        <div className="admin-form-group">
          <label>Hero Title</label>
          <input className="admin-input" {...register("heroTitle")} />
        </div>

        <div className="admin-form-group">
          <label>Hero Subtitle</label>
          <textarea className="admin-textarea" {...register("heroSubtitle")} />
        </div>

        <ImageUploadField 
          label="Hero Image" 
          currentUrl={heroImageUrl || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201.avif"} 
          onFileSelect={setHeroImageFile} 
        />

        <div className="admin-form-group">
          <label>About Us Short Text</label>
          <textarea className="admin-textarea" {...register("aboutText")} />
        </div>

        <hr style={{ margin: "40px 0", borderColor: "#e5e7eb" }} />

        <h3>Global Footer Settings</h3>
        <ImageUploadField 
          label="Footer Large Logo (Watermark)" 
          currentUrl={footerLargeLogoUrl || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996abf3862d1ec14a7895de_16fbc52c8b926ebab0f096f301c66ee9_footer-logo.svg"} 
          onFileSelect={setFooterLargeLogoFile} 
        />
        <ImageUploadField 
          label="Footer Side Image" 
          currentUrl={footerImageUrl || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996aab9363a895e16676c78_modern-residential-district-with-green-roof-balcony-generated-by-ai%202.avif"} 
          onFileSelect={setFooterImageFile} 
        />
        <div className="admin-form-group">
          <label>Footer Address</label>
          <input className="admin-input" {...register("footerAddress")} />
        </div>
        <div className="admin-form-group">
          <label>Footer Facebook Link</label>
          <input className="admin-input" {...register("footerFacebook")} />
        </div>
        <div className="admin-form-group">
          <label>Footer Linkedin Link</label>
          <input className="admin-input" {...register("footerLinkedin")} />
        </div>
        <div className="admin-form-group">
          <label>Footer Copyright Text</label>
          <input className="admin-input" {...register("footerCopyrightText")} />
        </div>

        <hr style={{ margin: "40px 0", borderColor: "#e5e7eb" }} />

        
        <hr style={{ margin: "40px 0", borderColor: "#e5e7eb" }} />

        <h3>Homepage - About Us Section</h3>
        <div className="admin-form-group">
          <label>About Subtitle</label>
          <input className="admin-input" {...register("aboutSubtitle")} />
        </div>
        <div className="admin-form-group">
          <label>About Title</label>
          <input className="admin-input" {...register("aboutTitle")} />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '15px' }}>
          <div className="admin-form-group" style={{ marginBottom: 0 }}>
            <label>Button Text</label>
            <input className="admin-input" {...register("aboutButtonText")} />
          </div>
          <div className="admin-form-group" style={{ marginBottom: 0 }}>
            <label>Button Link</label>
            <input className="admin-input" {...register("aboutButtonLink")} />
          </div>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1rem' }}>
          <ImageUploadField
            label="Left Image (Woman with phone)"
            currentUrl={homeImages.aboutImg1 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699455725d72d57dfa658881_about-1.avif"}
            onFileSelect={(file) => handleFileSelect("aboutImg1", file)}
          />
          <ImageUploadField
            label="Right Image (Modern House)"
            currentUrl={homeImages.aboutImg2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699455a81a33870b9d4fceb7_about-2.avif"}
            onFileSelect={(file) => handleFileSelect("aboutImg2", file)}
          />
        </div>

        <h4 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>About Statistics</h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="admin-form-group">
            <label>Stat 1 Number</label>
            <input className="admin-input" {...register("aboutStat1Num")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 1 Text</label>
            <input className="admin-input" {...register("aboutStat1Text")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 2 Number</label>
            <input className="admin-input" {...register("aboutStat2Num")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 2 Text</label>
            <input className="admin-input" {...register("aboutStat2Text")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 3 Number</label>
            <input className="admin-input" {...register("aboutStat3Num")} />
          </div>
          <div className="admin-form-group">
            <label>Stat 3 Text</label>
            <input className="admin-input" {...register("aboutStat3Text")} />
          </div>
        </div>

<h3>Partners Section</h3>
        <div className="admin-form-group">
          <label>Partner Section Text</label>
          <input className="admin-input" {...register("partnerText")} />
        </div>
        <div className="admin-form-group">
          <label>Partner Logos</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginBottom: '15px' }}>
            {partnerLogos.map((logo, index) => (
              <div key={index} style={{ position: 'relative', border: '1px solid #e5e7eb', padding: '10px', borderRadius: '8px', background: '#f9fafb' }}>
                <img src={logo} alt="Partner Logo" style={{ height: '40px', objectFit: 'contain' }} />
                <button type="button" onClick={() => removePartnerLogo(index)} style={{ position: 'absolute', top: '-10px', right: '-10px', background: 'red', color: 'white', border: 'none', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer', fontSize: '12px' }}>&times;</button>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <input type="file" accept="image/*" onChange={handleAddPartnerLogo} disabled={isUploadingLogo} />
            {isUploadingLogo && <span style={{ fontSize: '14px', color: '#6b7280' }}>Uploading...</span>}
          </div>
        </div>

        <button type="submit" className="admin-btn" disabled={isSaving} style={{ marginTop: '15px' }}>
          {isSaving ? "Saving..." : "Save Settings"}
        </button>

        <hr style={{ margin: "40px 0", borderColor: "#e5e7eb" }} />

        <h3>Home Page — Insights / Thoughts Section</h3>
        
        <div className="admin-form-group">
          <label>Insights Section Label</label>
          <input className="admin-input" {...register("insightsLabel")} />
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
          <div className="admin-form-group">
            <label>Heading Part 1</label>
            <input className="admin-input" {...register("insightsTitle1")} />
          </div>
          <div className="admin-form-group">
            <label>Heading Part 2</label>
            <input className="admin-input" {...register("insightsTitle2")} />
          </div>
          <div className="admin-form-group">
            <label>Heading Part 3</label>
            <input className="admin-input" {...register("insightsTitle3")} />
          </div>
        </div>

        <h4 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Insight Card 1</h4>
        <div style={{ border: '1px solid #e5e7eb', padding: '15px', borderRadius: '8px', marginBottom: '15px', background: '#f9fafb' }}>
          <ImageUploadField
            label="Card 1 Image"
            currentUrl={homeImages.insight1Image || "https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b0d9f614702ad1e4f4c_blog-1.avif"}
            onFileSelect={(file) => handleFileSelect("insight1Image", file)}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '10px' }}>
            <div className="admin-form-group">
              <label>Date</label>
              <input className="admin-input" {...register("insight1Date")} />
            </div>
            <div className="admin-form-group">
              <label>Category Tag</label>
              <input className="admin-input" {...register("insight1Tag")} />
            </div>
          </div>
          <div className="admin-form-group">
            <label>Title</label>
            <input className="admin-input" {...register("insight1Title")} />
          </div>
          <div className="admin-form-group">
            <label>Link/URL</label>
            <input className="admin-input" {...register("insight1Link")} />
          </div>
        </div>

        <h4 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Insight Card 2</h4>
        <div style={{ border: '1px solid #e5e7eb', padding: '15px', borderRadius: '8px', marginBottom: '15px', background: '#f9fafb' }}>
          <ImageUploadField
            label="Card 2 Image"
            currentUrl={homeImages.insight2Image || "https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b810a7a2f2946486c27_blog-2.avif"}
            onFileSelect={(file) => handleFileSelect("insight2Image", file)}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '10px' }}>
            <div className="admin-form-group">
              <label>Date</label>
              <input className="admin-input" {...register("insight2Date")} />
            </div>
            <div className="admin-form-group">
              <label>Category Tag</label>
              <input className="admin-input" {...register("insight2Tag")} />
            </div>
          </div>
          <div className="admin-form-group">
            <label>Title</label>
            <input className="admin-input" {...register("insight2Title")} />
          </div>
          <div className="admin-form-group">
            <label>Link/URL</label>
            <input className="admin-input" {...register("insight2Link")} />
          </div>
        </div>

        <h4 style={{ marginTop: '1.5rem', marginBottom: '1rem' }}>Insight Card 3</h4>
        <div style={{ border: '1px solid #e5e7eb', padding: '15px', borderRadius: '8px', marginBottom: '15px', background: '#f9fafb' }}>
          <ImageUploadField
            label="Card 3 Image"
            currentUrl={homeImages.insight3Image || "https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969ba41f5a252f22846bc1_blog-3.avif"}
            onFileSelect={(file) => handleFileSelect("insight3Image", file)}
          />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '10px' }}>
            <div className="admin-form-group">
              <label>Date</label>
              <input className="admin-input" {...register("insight3Date")} />
            </div>
            <div className="admin-form-group">
              <label>Category Tag</label>
              <input className="admin-input" {...register("insight3Tag")} />
            </div>
          </div>
          <div className="admin-form-group">
            <label>Title</label>
            <input className="admin-input" {...register("insight3Title")} />
          </div>
          <div className="admin-form-group">
            <label>Link/URL</label>
            <input className="admin-input" {...register("insight3Link")} />
          </div>
        </div>

        <hr style={{ margin: "40px 0", borderColor: "#e5e7eb" }} />

        <h3>Home Page — Service Section Images</h3>
        <ImageUploadField 
          label="Service Section Large Image" 
          currentUrl={homeImages.serviceTop || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69955c8fb036a9c2d0bcd309_Architectural%20Services%20Tailored%20to%20Your%20Need.avif"} 
          onFileSelect={(f) => handleFileSelect("serviceTop", f)} 
        />
        <ImageUploadField 
          label="Service Section Small Image (right card)" 
          currentUrl={homeImages.serviceRight || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe88_Patner-img-3.avif"} 
          onFileSelect={(f) => handleFileSelect("serviceRight", f)} 
        />

        <div className="admin-form-group">
          <label>Service Section Description Text (shown below the small image)</label>
          <textarea className="admin-textarea" {...register("serviceText")} />
        </div>

        <button type="submit" className="admin-btn" disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}
