# HVD update
1. Copy `components/hvd` and `public/hvd` into your project (needs `gsap`).
2. Delete the old timeline and use `<ProcessTimeline />` (import from `@/components/hvd/ProcessTimeline`).
3. About photos: replace scissors/magnifier/camera with `/hvd/about-think.jpg`, `about-shoot.jpg`, `about-build.jpg`.
4. Founders: replace the two blocks with
   `<img src="/hvd/founders.jpg" alt="Harshvardhan Dubey, Founder, and Pooja Prajapati, Co-Founder" style={{width:'min(100%,680px)',height:'auto',display:'block',margin:'0 auto'}} />`
5. Work grid hover: change sibling blur to 1px and opacity to 0.75.

The images are cropped from screenshots, so they are low resolution. Get the original files from HVD and confirm they are approved for the website.
