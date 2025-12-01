# Deployment Guide for Portfolio Website

## Large Files Issue & Solutions

Your portfolio contains large video and image files that exceed GitHub's file size limits. Here are 3 solutions:

### Option 1: Use Git LFS (Recommended for GitHub)
```bash
# Install Git LFS
git lfs install

# Track large file types
git lfs track "*.mp4"
git lfs track "*.jpg"
git lfs track "*.jpeg"
git lfs track "*.png"

# Add and commit
git add .gitattributes
git add .
git commit -m "Add Git LFS tracking for large media files"
git push origin main
```

### Option 2: Use External Hosting (Best for Performance)
Host your videos on:
- **YouTube** (embed videos)
- **Vimeo** (for portfolio quality)
- **Cloudinary** (automatic optimization)
- **Vercel/Netlify** file hosting

### Option 3: Compress Files Locally
```bash
# Use FFmpeg to compress videos
ffmpeg -i input.mp4 -vcodec h264 -acodec mp2 output.mp4

# Or use online tools like:
# - HandBrake (free video compressor)
# - TinyPNG (image compression)
```

## Current Large Files:
- `public/videos/Fibal_book animation.mp4` (45.52 MB)
- `public/videos/Concept_for_book_aniamtion_raw.mp4` (32.96 MB)
- `public/images/IMG_20230525_024621 1.jpg` (31 MB)

## Quick Fix Applied:
- Updated `.gitignore` to exclude large media files
- This prevents them from being committed to Git

## Next Steps:
Choose one of the options above based on your preference!