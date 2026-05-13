import Media from "../models/media.model.js";
import { generateImageHash } from "../utils/hash.util.js";
import { calculateHammingDistance } from "../utils/compareHash.util.js";
import { getMediaBucket } from "../utils/bucket.util.js";


export const createMediaMetadata = async (file) => {

  let hash = null;

  if (file.mimetype.startsWith("image/")) {

    hash = await generateImageHash(file.path);

  }


  // exact duplicate
  let existing = null;

  if (hash) {

    existing = await Media.findOne({
      perceptualHash: hash
    });

  }

  if (existing) {

    return {
      type: "duplicate",
      data: existing
    };

  }

  // similar images
  if (hash) {

    const allImages = await Media.find();

    for (const image of allImages) {

      const distance = calculateHammingDistance(
        hash,
        image.perceptualHash
      );

      if (distance <= 15) {

        return {
          type: "similar",
          distance,
          data: image
        };

      }

    }

  }
  const bucket = getMediaBucket(file);
  // save new image
  const media = await Media.create({
    originalName: file.originalname,
    fileName: file.filename,
    size: file.size,
    type: file.mimetype,
    source: "local_gallery",
    path: file.path,
    perceptualHash: hash,
    bucket
  });

  return {
    type: "new",
    data: media
  };

};