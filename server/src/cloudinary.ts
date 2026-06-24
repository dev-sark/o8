import { v2 as cloudinary } from "cloudinary";

let configured = false;

/** Cloudinary uploads require all three credentials. */
export function cloudinaryEnabled(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

function ensureConfigured() {
  if (!configured) {
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_API_SECRET,
    });
    configured = true;
  }
}

export interface UploadResult {
  type: "image" | "video";
  url: string;
  publicId: string;
  resourceType: string;
  width?: number;
  height?: number;
}

/** Upload a file buffer to Cloudinary (auto-detects image vs video). */
export function uploadBuffer(
  buffer: Buffer,
  folder = "o8-media"
): Promise<UploadResult> {
  ensureConfigured();
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "auto" },
      (err, res) => {
        if (err || !res) return reject(err || new Error("Upload failed"));
        resolve({
          type: res.resource_type === "video" ? "video" : "image",
          url: res.secure_url,
          publicId: res.public_id,
          resourceType: res.resource_type,
          width: res.width,
          height: res.height,
        });
      }
    );
    stream.end(buffer);
  });
}

/** Remove a previously uploaded asset. */
export async function destroyAsset(
  publicId: string,
  resourceType: string
): Promise<void> {
  ensureConfigured();
  await cloudinary.uploader.destroy(publicId, {
    resource_type: resourceType,
  });
}
