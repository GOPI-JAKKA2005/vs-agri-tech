const imageMaxDimension = 1600;
const imageQuality = 0.82;

function formatBytes(bytes) {
  if (!bytes) return "0 KB";
  const units = ["B", "KB", "MB", "GB"];
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** index).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
}

function replaceExtension(fileName, extension) {
  return fileName.replace(/\.[^.]+$/, `.${extension}`);
}

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    const objectUrl = URL.createObjectURL(file);

    image.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(image);
    };
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("Image compression failed."));
    };
    image.src = objectUrl;
  });
}

function canvasToBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) {
          resolve(blob);
          return;
        }
        reject(new Error("Image compression failed."));
      },
      type,
      quality
    );
  });
}

export async function compressImageFile(file) {
  if (!file.type.startsWith("image/")) {
    return { file, message: "" };
  }

  const image = await loadImage(file);
  const scale = Math.min(1, imageMaxDimension / Math.max(image.width, image.height));
  const width = Math.round(image.width * scale);
  const height = Math.round(image.height * scale);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  canvas.width = width;
  canvas.height = height;
  context.drawImage(image, 0, 0, width, height);

  const outputType = file.type === "image/png" ? "image/webp" : "image/jpeg";
  const blob = await canvasToBlob(canvas, outputType, imageQuality);
  const extension = outputType === "image/webp" ? "webp" : "jpg";
  const compressedFile = new File([blob], replaceExtension(file.name, extension), {
    type: outputType,
    lastModified: Date.now()
  });

  if (compressedFile.size >= file.size) {
    return {
      file,
      message: `Image already optimized (${formatBytes(file.size)}).`
    };
  }

  return {
    file: compressedFile,
    message: `Image compressed from ${formatBytes(file.size)} to ${formatBytes(compressedFile.size)}.`
  };
}

export function getOptimizedCloudinaryVideoUrl(url) {
  if (!url || !url.includes("/video/upload/")) {
    return url;
  }

  if (url.includes("/video/upload/q_auto")) {
    return url;
  }

  return url.replace("/video/upload/", "/video/upload/q_auto:good,f_auto/");
}

export function buildMediaUploadMessage(uploadType, compressionMessage) {
  if (compressionMessage) {
    return `${compressionMessage} Upload complete.`;
  }

  if (uploadType === "video") {
    return "Video uploaded with optimized Cloudinary delivery.";
  }

  return "Upload complete.";
}
