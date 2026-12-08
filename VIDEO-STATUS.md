# PARMA — Video status

Updated: 8 December 2026

## Reporting workflow

This is the Program Manager's public, sanitized record of video editing sprints. Update it after every video sprint with objective, actual completion, reviewed sources, exact selections, edit decisions, deliverables, verification, owner approval and next steps. Video sprint numbering is separate from website/product sprints in PROJECT-STATUS.md.

Keep original footage, finished video files, thumbnails, private media URLs/IDs, credentials and confidential information out of this repository. Review copies belong in the owner-controlled Media Library, in **11 - Video Edits for Review**. Record filenames and delivery status here, never private access links. A review upload does not grant creative acceptance, publication rights or deployment approval. Stop after each approved editing sprint for owner feedback.

## Video Sprint 001 — Cinematic sample

**Objective:** Within a maximum 15-minute editing sprint, create one 8–12-second silent cinematic sample from the owner's actual footage.

**Completion:** Sample produced and verified; private review delivery completed. Awaiting owner creative feedback. No further editing sprint has begun. No website integration, public media publication or deployment was performed.

### Source review

Surveyed sampled contact sheets from seven original 1920×1080 DJI videos, with closer sampling of the selected passages. This was not a complete real-time watch of all footage.

| Source filename | Approximate source duration |
| --- | --- |
| DJI_0220.mp4 | 44.44 s |
| DJI_0222.mp4 | 20.04 s |
| DJI_0230.mp4 | 28.81 s |
| DJI_0231.mp4 | 30.80 s |
| DJI_0232.mp4 | 53.99 s |
| DJI_0237.mp4 | 39.97 s |
| DJI_0238.mp4 | 22.47 s |

### Selected footage

Source times are elapsed time from each original file; out points are exclusive.

| Output timeline | Source | Source in | Source out | Playback speed | Selection |
| --- | --- | --- | --- | --- | --- |
| 00:00.000–00:05.000 | DJI_0222.mp4 | 00:02.000 | 00:04.500 | 50% | Lily pads, water, reeds and dock; intimate opening |
| 00:05.000–00:10.000 | DJI_0231.mp4 | 00:18.000 | 00:20.500 | 50% | Wider lake and woodland; passage after foreground-tree obstruction |

### Editing and creative direction

Raw, natural, atmospheric and restrained. Two five-second shots move from intimate water detail to a wider landscape, joined by one straight cut at five seconds. Half-speed playback uses the approximately 60 fps source material for 30 fps delivery without optical-flow interpolation. Original 16:9 framing retained; no added camera motion or stabilization.

Subtle tonal adjustment gently lifts the black floor and compresses the brightest values; saturation is reduced to 90% of the source setting. No artificial color palette, added grain, transition effects, text, logos, music, stock or synthetic footage.

### Delivered output

- Filename: `PARMA-cinematic-sample-001.mp4`.
- Duration: **10.00 seconds**, 300 frames.
- Resolution: **1920×1080**, landscape 16:9, **30 fps**.
- Format: **MP4 / H.264 High / yuv420p / Rec.709**, fast-start enabled.
- Audio: none; no audio stream.
- File size: **15,755,905 bytes**.
- Delivery: uploaded to the private Media Library's **11 - Video Edits for Review** folder. Private links are intentionally omitted.

### Verification performed

- Render completed with FFmpeg; the entire MP4 decoded successfully with exit status 0 and no errors.
- Verified duration, resolution, codec, frame rate and absence of audio.
- Inspected ten exported frames at one-second intervals. Verification was decode and frame inspection, not a real-time player watch.
- Drive metadata readback confirmed the filename, MIME type, byte count and intended review-folder parent. Uploaded MD5 matches the local output.
- Review folder and uploaded file permissions read back as owner-only, with no public or domain permission.
- Original Drive media were read only and remain unchanged. No raw or finished video files are included in this reporting commit.

### Approval and rights

**Owner creative approval: pending.** Authorization to create the sample and upload it for private review does not constitute acceptance of the edit. Publication, website use and deployment remain unapproved for this sample.

Only owner-supplied footage was used as instructed. No third-party footage or music was used. Underlying ownership was not independently audited. No clearly identifiable guests were observed in the selected review frames.

### Outstanding work and recommended next sprint

1. Nibha reviews the private MP4 and gives feedback on shot choice, pacing and grade.
2. Subject to explicit approval, refine this sample in a maximum 15-minute sprint. Retain the existing review version and upload a separately named revision.
3. Scope a 15–20-second homepage loop only after creative direction is accepted; integration and deployment require separate authorization.

**Stopped awaiting owner feedback.** The GitHub reporting and private delivery follow-up is administrative; it is not a new editing sprint.

