export const getMediaBucket = (file) => {
  const fileName = file.originalname.toLowerCase();
  const mimeType = file.mimetype;
  const size = file.size;

  const isImage = mimeType.startsWith("image/");
  const isVideo = mimeType.startsWith("video/");

  console.log(file);


  // 50MB+
  const LARGE_VIDEO_SIZE = 20 * 1024 * 1024;

  if (
    isImage &&
    (
      fileName.includes("screenshot") ||
      fileName.includes("screen") ||
      fileName.includes("ss_")
    )
  ) {
    return "screenshot";
  }

  if (
    isImage &&
    (
      fileName.includes("burst") ||
      fileName.includes("burst_") ||
      fileName.includes("img_")
    )
  ) {
    return "burst_photo";
  }

  if (isVideo && size >= LARGE_VIDEO_SIZE) {
    return "large_video";
  }

  if (isImage) {
    return "normal_image";
  }

  if (isVideo) {
    return "normal_video";
  }

  return "other";
};