# APEX X Video Instructions

## Required Video Files

Place the following video files in the `public/` directory:

1. `apex-explode.mp4` - Primary video file (H.264 codec)
2. `apex-explode.webm` - Fallback video file (VP9/WebM codec)

## Video Specifications

For optimal performance and quality, use the following specifications:

- **Resolution**: 1920×1080 or 4K (3840×2160)
- **Duration**: 8–12 seconds
- **Frame Rate**: 30fps
- **Codec**: H.264 (MP4) + VP9 (WebM)
- **Background**: Clean white (#FAFAFA) or transparent
- **Content**: 
  - Start: Fully assembled motorcycle
  - Middle: Motorcycle disassembling/exploding into precision-engineered parts
  - End: Parts reassembling into the complete motorcycle (90-100% scroll)

## Video Content Timeline

The video should show:
- **0-30%**: Assembled motorcycle (intro)
- **30-60%**: Disassembly/explosion phase
- **60-90%**: Fully exploded view showing individual parts
- **90-100%**: Reassembly phase for emotional finale

## Placeholder

If you don't have the actual video files yet, you can:
1. Use any sample video for testing
2. Create a simple animation using video editing software
3. Contact a video production team for professional motorcycle explosion footage

## Testing

To test without a video, you can temporarily modify `src/components/hero.tsx` to use a placeholder image or a sample video URL.
