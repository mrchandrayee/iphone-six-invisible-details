# iPhone — Six Invisible Details

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/iphone-six-invisible-details/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive interactive recreation of the six touch/motion principles in the uploaded 114.5-second video.

## Video-derived principles and visible values

1. **Press feedback — Move on touch.** The video compares 120ms delayed response with 0ms response and states: “Respond on touch down, not on release.”
2. **Springs — Springs, not timers.** Fixed 300ms motion versus spring motion; damping 0.8 and 1.5% overshoot.
3. **Momentum — Let it glide.** 1000px glide and rate 0.998.
4. **Rubber band — The edge stretches.** A 200px pull produces 86px of visible stretch; the edge indicates the end.
5. **Interruptible — Change your mind.** Video compares waiting 180ms for the old move with a 0ms mid-motion reversal.
6. **Continuous corners — Corners that flow.** Video compares a curve with 1 jump against a continuous curve with 0 jumps.

The end slate also summarizes: Press feedback 0ms (not 120ms); Springs damping 0.8 / 1.5% overshoot; Momentum 1000px / rate 0.998. The remaining values are described visually in their corresponding sections.

## Try the demos

- Press and hold either Continue button to compare touch-down response.
- Tap each spring object to replay its movement.
- Drag either list and release to compare no-glide and momentum behavior.
- Pull the lower rubber-band list downward and release.
- Tap close/reopen rapidly on both interruptibility examples.
- Compare the standard and continuous corner diagrams.

## Run locally

No dependencies or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files

- `index.html` — six demos and the summary
- `styles.css` — dark visual system, responsive layout and motion curves
- `app.js` — touch response, spring trigger, inertial drag, rubber band, interruptible motion

## Accuracy note

The video presents visual comparisons and numeric design principles, not the original HTML/CSS/JavaScript source. This is a complete runnable implementation recreated from the visible screens and specifications, not the original creator's source-code extraction. The “iPhone” label refers to the interaction principles shown in the video; this is a browser demo, not an iOS native app.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
