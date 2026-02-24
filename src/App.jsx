import "./index.css";
import RevealText from "./RevealText";

export default function App() {
  return (
    <>
    <section className="main">
      <div className="wrapper">
        <img src="./img_1.jpg" alt="image" />
      </div>
      <RevealText> <h1>Framed in tungsten and shadows, every shot holds its own deliberate
      tension.</h1></RevealText>
      <div className="black"></div>
    </section>

    <section className="main">
      <div className="wrapper">
        <img src="./img_2.jpg" alt="image" />
      </div>
      <RevealText><p>This is cinematography in its raw form with practical lamps, soft
            falloff, and the presence of grain that fills each corner of the
            frame. Every room functions as a set and every posture becomes a
            composition. Light moves across furniture and faces, shaping scenes
            with a natural sense of depth.</p></RevealText>
      <div className="black"></div>
    </section>
    </>
  )
}