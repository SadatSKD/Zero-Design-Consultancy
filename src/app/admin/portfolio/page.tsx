"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Trash2, Edit } from "lucide-react";

type PortfolioFormData = {
  title: string;
  location: string;
  isFeatured: boolean;
  buttonText: string;
  buttonLink: string;
};

type PortfolioItem = {
  _id: string;
  title: string;
  location: string;
  imageUrl: string;
  slug: string;
  isFeatured: boolean;
  buttonText?: string;
  buttonLink?: string;
};

export default function PortfolioAdminPage() {
  const [portfolios, setPortfolios] = useState<PortfolioItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingImageUrl, setEditingImageUrl] = useState<string | null>(null);

  const { register, handleSubmit, reset, setValue } = useForm<PortfolioFormData>();

  useEffect(() => {
    fetchPortfolios();
  }, []);

  const fetchPortfolios = async () => {
    const res = await fetch("/api/portfolio");
    const data = await res.json();
    setPortfolios(data);
    setIsLoading(false);
  };

  const handleEditClick = (item: PortfolioItem) => {
    setEditingId(item._id);
    setEditingImageUrl(item.imageUrl);
    setValue("title", item.title);
    setValue("location", item.location);
    setValue("isFeatured", item.isFeatured || false);
    setValue("buttonText", item.buttonText || "See Full Project");
    setValue("buttonLink", item.buttonLink || `/portfolio/${item.slug}`);
    setImageFile(null); // Clear any pending file upload
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingImageUrl(null);
    reset();
    setImageFile(null);
  };

  const onSubmit = async (data: PortfolioFormData) => {
    if (!editingId && !imageFile) {
      alert("Please select an image first");
      return;
    }

    setIsSaving(true);

    let imageUrl = editingImageUrl;

    // If there's a new file, upload it
    if (imageFile) {
      const formData = new FormData();
      formData.append("file", imageFile);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) {
        const err = await uploadRes.json().catch(() => ({}));
        alert(`Failed to upload image: ${err.error || uploadRes.statusText}`);
        setIsSaving(false);
        return;
      }

      const uploadData = await uploadRes.json();
      imageUrl = uploadData.secure_url;
    }

    // Save to MongoDB
    // Ensure boolean is passed correctly
    const payload = { 
      ...data, 
      imageUrl,
      isFeatured: !!data.isFeatured
    };

    let res;
    if (editingId) {
      // Update existing
      res = await fetch(`/api/portfolio/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      // Create new
      res = await fetch("/api/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    setIsSaving(false);

    if (res && res.ok) {
      alert(editingId ? "Portfolio item updated successfully!" : "Portfolio item added successfully!");
    } else {
      alert("Failed to save portfolio item. Please try again.");
    }

    setEditingId(null);
    setEditingImageUrl(null);
    setImageFile(null);
    reset();
    fetchPortfolios();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this portfolio item?")) return;
    
    await fetch(`/api/portfolio/${id}`, {
      method: "DELETE",
    });
    if (editingId === id) {
      cancelEdit();
    }
    fetchPortfolios();
  };

  return (
    <div>
      <div className="admin-card" style={{ marginBottom: "20px" }}>
        <h2>{editingId ? "Edit Portfolio Item" : "Add New Portfolio Item"}</h2>
        <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: "20px" }}>
          <div className="admin-form-group">
            <label>Project Title</label>
            <input className="admin-input" required {...register("title")} />
          </div>

          <div className="admin-form-group">
            <label>Location</label>
            <input className="admin-input" required {...register("location")} />
          </div>

          <div className="admin-form-group" style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "20px", marginBottom: "20px" }}>
            <input type="checkbox" id="isFeatured" {...register("isFeatured")} style={{ width: "20px", height: "20px" }} />
            <label htmlFor="isFeatured" style={{ margin: 0 }}>Show on Homepage (Featured)</label>
          </div>

          <div className="admin-form-group">
            <label>Button Text (Optional)</label>
            <input className="admin-input" placeholder="See Full Project" {...register("buttonText")} />
          </div>

          <div className="admin-form-group">
            <label>Button Link (Optional)</label>
            <input className="admin-input" placeholder="/portfolio/project-slug" {...register("buttonLink")} />
            <small style={{ color: "#6b7280" }}>Leave empty to automatically link to the portfolio details page.</small>
          </div>

          <div className="admin-form-group">
            <label>Project Image {editingId && "(Leave empty to keep current image)"}</label>
            {editingImageUrl && (
               <img src={editingImageUrl} alt="Current" style={{ width: "100px", height: "100px", objectFit: "cover", marginBottom: "10px", borderRadius: "8px" }} />
            )}
            <input 
              type="file" 
              accept="image/*" 
              required={!editingId}
              className="admin-input"
              onChange={(e) => {
                if (e.target.files && e.target.files[0]) {
                  setImageFile(e.target.files[0]);
                }
              }}
            />
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button type="submit" className="admin-btn" disabled={isSaving}>
              {isSaving ? "Saving..." : editingId ? "Update Item" : "Add Portfolio Item"}
            </button>
            {editingId && (
              <button type="button" onClick={cancelEdit} className="admin-btn" style={{ backgroundColor: "#6b7280" }}>
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="admin-card">
        <h2>Existing Portfolio Items</h2>
        {isLoading ? (
          <p>Loading...</p>
        ) : portfolios.length === 0 ? (
          <p>No portfolio items found.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px" }}>
            {portfolios.map((item) => (
              <div key={item._id} style={{ border: "1px solid #e5e7eb", borderRadius: "8px", padding: "10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <img src={item.imageUrl} alt={item.title} style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "4px" }} />
                  <div>
                    <h4 style={{ margin: "0 0 5px 0" }}>
                      {item.title} {item.isFeatured && <span style={{ fontSize: "10px", backgroundColor: "#3b82f6", color: "white", padding: "2px 6px", borderRadius: "10px", verticalAlign: "middle" }}>Featured</span>}
                    </h4>
                    <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>{item.location}</p>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "10px" }}>
                  <button 
                    onClick={() => handleEditClick(item)}
                    style={{ background: "none", border: "none", color: "#3b82f6", cursor: "pointer" }}
                    aria-label="Edit"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleDelete(item._id)}
                    style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer" }}
                    aria-label="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
