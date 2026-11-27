export default function GestureControlledLED() {
  return (
    <main style={{ padding: "40px", maxWidth: "800px", margin: "auto" }}>
      <h1>Building a Gesture Controlled LED using computer vision</h1>

      <p>DATE : June 26, 2026</p>

      <hr />

      <p>
        This was my first project combining computer vision with embedded
        electronics.
      </p>

      <h2>The Idea</h2>



      <p>
        I wanted to control a real LED using only hand gestures detected through
        my webcam.
      </p>

      <h2>Technologies</h2>

      <ul>
        <li>Python</li>
        <li>OpenCV</li>
        <li>MediaPipe</li>
        <li>Arduino</li>
      </ul>

      <video
  controls
  width="700"
  style={{ borderRadius: "10px", marginTop: "20px" }}
>
  
    <source
  src="/kalyanibharadwaj.github.io/videos/gesture-controlled-led.mp4"
  type="video/mp4"
/>
  
  Your browser does not support the video tag.
</video>

      <h2>What I Learned</h2>

      <p>
        This project taught me how computer vision can interact with hardware
        through serial communication.
      </p>
    </main>
  );
}