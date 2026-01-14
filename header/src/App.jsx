import Header from "./header.jsx";
export default function App() {
  return (
    <>
      <Header />
      <main className="content" id="home" >
        <section className="hero" id="about" >
          <h1>Hi, I'm Mouhib</h1>
          <p>student</p>
        </section>
        <section className="section" id="projects">
          <h2>projects</h2>
          <p>last work ...</p>
        </section>
        <section className="section" id="contact">
          <h2>contact</h2>
          <p>lets get in touch</p>
        </section>
      </main>
    </>
  )
}