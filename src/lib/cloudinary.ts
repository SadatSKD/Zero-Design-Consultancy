import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const deleteCloudinaryImage = async (url: string) => {
  if (!url || !url.includes("cloudinary.com")) return false;

  try {
    const parts = url.split("/");
    const filename = parts.pop();
    const folder = parts.pop();
    
    if (!filename || !folder) return false;

    const publicId = `${folder}/${filename.split(".")[0]}`;

    return new Promise((resolve) => {
      cloudinary.uploader.destroy(publicId, (error, result) => {
        if (error) resolve(false);
        else resolve(true);
      });
    });
  } catch (err) {
    console.error("Cloudinary delete error:", err);
    return false;
  }
};
