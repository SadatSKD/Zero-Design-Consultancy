"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { Trash2, Edit } from "lucide-react";

type TeamFormData = {
  name: string;
  role: string;
};

type TeamMember = {
  _id: string;
  name: string;
  role: string;
  imageUrl: string;
};

export default function TeamAdminPage() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingImageUrl, setEditingImageUrl] = useState<string | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const { register, handleSubmit, reset, setValue } = useForm<TeamFormData>();

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    const res = await fetch("/api/team");
    const data = await res.json();
    setMembers(data);
    setIsLoading(false);
  };

  const handleEditClick = (item: TeamMember) => {
    setEditingId(item._id);
    setEditingImageUrl(item.imageUrl);
    setValue("name", item.name);
    setValue("role", item.role);
    setImageFile(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingImageUrl(null);
    reset();
    setImageFile(null);
    setImagePreview(null);
  };

  const onSubmit = async (data: TeamFormData) => {
    if (!editingId && !imageFile) {
      alert("Please select an image first");
      return;
    }

    setIsSaving(true);
    let imageUrl = editingImageUrl;

    if (imageFile) {
      const formData = new FormData();
      formData.append("file", imageFile);

      const uploadRes = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) {
        alert("Failed to upload image");
        setIsSaving(false);
        return;
      }

      const uploadData = await uploadRes.json();
      imageUrl = uploadData.secure_url;
    }

    const payload = { ...data, imageUrl };

    let res;
    if (editingId) {
      res = await fetch(`/api/team/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else {
      res = await fetch("/api/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }

    setIsSaving(false);

    if (res && res.ok) {
      alert(editingId ? "Team member updated successfully!" : "Team member added successfully!");
    } else {
      alert("Failed to save team member. Please try again.");
    }

    setEditingId(null);
    setEditingImageUrl(null);
    reset();
    setImageFile(null);
    setImagePreview(null);
    fetchMembers();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this team member?")) return;
    
    await fetch(`/api/team/${id}`, { method: "DELETE" });
    if (editingId === id) {
      cancelEdit();
    }
    fetchMembers();
  };

  return (
    <div>
      <div className="admin-card" style={{ marginBottom: "20px" }}>
        <h2>{editingId ? "Edit Team Member" : "Add New Team Member"}</h2>
        <form onSubmit={handleSubmit(onSubmit)} style={{ marginTop: "20px" }}>
          <div className="admin-form-group">
            <label>Name</label>
            <input className="admin-input" required {...register("name")} />
          </div>

          <div className="admin-form-group">
            <label>Role</label>
            <input className="admin-input" required {...register("role")} />
          </div>

          <div className="admin-form-group">
            <label>Profile Image {editingId && "(Leave empty to keep current image)"}</label>

            {/* Show preview of newly selected file, or the existing saved image */}
            {(imagePreview || editingImageUrl) && (
              <div style={{ marginBottom: "12px" }}>
                <img
                  src={imagePreview || editingImageUrl!}
                  alt={imagePreview ? "New preview" : "Current image"}
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "12px",
                    border: imagePreview ? "3px solid #3b82f6" : "2px solid #e5e7eb",
                    display: "block",
                  }}
                />
                {imagePreview && (
                  <p style={{ fontSize: "12px", color: "#3b82f6", marginTop: "4px" }}>New image selected — will be saved on submit</p>
                )}
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              required={!editingId}
              className="admin-input"
              onChange={(e) => {
                const file = e.target.files?.[0] ?? null;
                setImageFile(file);
                if (file) {
                  const url = URL.createObjectURL(file);
                  setImagePreview(url);
                } else {
                  setImagePreview(null);
                }
              }}
            />
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button type="submit" className="admin-btn" disabled={isSaving}>
              {isSaving ? "Saving..." : editingId ? "Update Member" : "Add Team Member"}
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
        <h2>Current Team Members</h2>
        {isLoading ? (
          <p>Loading...</p>
        ) : members.length === 0 ? (
          <p>No team members found.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "20px" }}>
            {members.map((item) => (
              <div key={item._id} style={{ border: "1px solid #e5e7eb", borderRadius: "8px", padding: "10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <img src={item.imageUrl} alt={item.name} style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "30px" }} />
                  <div>
                    <h4 style={{ margin: "0 0 5px 0" }}>{item.name}</h4>
                    <p style={{ margin: 0, fontSize: "12px", color: "#6b7280" }}>{item.role}</p>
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
