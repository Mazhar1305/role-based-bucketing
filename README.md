# Media Bucketing System

A Node.js and MongoDB based media indexing system that automatically categorizes uploaded files into different buckets.

## Features

- Upload media files
- Store metadata in MongoDB
- Detect exact duplicate images
- Detect similar images using perceptual hashing
- Categorize media into:
  - screenshot
  - burst_photo
  - normal_image
  - normal_video
  - large_video

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- image-hash

## API Endpoint

```http
POST /api/media/upload
