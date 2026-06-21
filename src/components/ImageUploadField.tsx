import { useState } from "react";

interface ImageUploadFieldProps {
  label: string;
  currentUrl: string;
  onFileSelect: (file: File | null) => void;
}

export default function ImageUploadField({ label, currentUrl, onFileSelect }: ImageUploadFieldProps) {
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div className="admin-form-group">
      <label>{label}</label>
      {(preview || currentUrl) && (
        <div style={{ marginBottom: "10px" }}>
          <img 
            src={preview || currentUrl} 
            alt={label} 
            style={{ maxWidth: "200px", borderRadius: "8px", border: "1px solid #e5e7eb" }} 
          />
        </div>
      )}
      <input 
        type="file" 
        accept="image/*" 
        className="admin-input"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            onFileSelect(file);
            setPreview(URL.createObjectURL(file));
          } else {
            onFileSelect(null);
            setPreview(null);
          }
        }}
      />
    </div>
  );
}
