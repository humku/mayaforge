import BriefForm from "@/components/site/BriefForm";
import ListingViewer from "@/components/site/ListingViewer";
import RangeGallery from "@/components/site/RangeGallery";
import { cv, cvSamples, src, stores, thumb, thumbnails, upwork, wall, whatsapp } from "@/components/site/work";

const steps = [
  { title: "Market research", text: "We read Amazon Brand Analytics and Helium 10 for demand, then follow Reddit, X and TikTok to see which designs people respond to right now.", get: "Niche, trend and competitor findings" },
  { title: "Ideation", text: "Those signals become named design concepts, more than 1,000 in a research cycle. You choose which directions go ahead.", get: "A concept list to approve" },
  { title: "Print-ready designs", text: "We generate the images for every approved concept in Midjourney, then a designer makes each one print-ready with the right size, bleed and wrap.", get: "Print files at 300 DPI" },
  { title: "Mockup catalog", text: "Each design goes onto product mockups in bulk through Photoshop Smart Objects. You get a catalog that stands out in search, with every listing in one style.", get: "A full image set per listing" },
];

const quotes = [
  { text: "It was a very good experience to work with Abdullah — the requested images were great, the communication was wonderful. I highly recommend working with him!", from: "Midjourney images" },
  { text: "Fast communication and gives you a lot of AI design options.", from: "AI cat figures" },
  { text: "Muhammad was a fantastic freelancer. He took on a very urgent implementation project with a very friendly, responsive and understanding attitude.", from: "GenAI images" },
];

const faqs = [
  { q: "How fast is delivery?", a: "The first draft usually arrives within 24 to 48 hours. For larger batches we agree a delivery schedule before starting." },
  { q: "What files do we receive?", a: "Print-ready PNG at 300 DPI and PDF with bleed, plus source files where the product needs them. Listing images come as square files, ready to upload." },
  { q: "Do you use AI?", a: "Yes. AI image generation is part of how we produce at volume. A designer directs, edits and checks every file before you see it." },
  { q: "Can you match our existing brand?", a: "Yes. Send your guidelines or your best listings and we will build the batch around them." },
  { q: "What about revisions?", a: "Revisions are included. We keep refining until you approve the design." },
  { q: "How is a batch priced?", a: "By product type, number of designs and images per design. Bulk orders get a lower rate per design. Send a brief and we will quote it." },
];

export default function Home() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="logo">Abdullah Graphics</a>
        <nav aria-label="Main">
          <a href="#listing">Listing sets</a>
          <a href="#range">Work</a>
          <a href="#process">Process</a>
          <a href="#questions">Questions</a>
        </nav>
        <a href="#brief" className="btn small">Send a brief</a>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-text">
            <h1>Product designs and listing images for Amazon brands, made at scale</h1>
            <p>We research the market, come up with the ideas, design the products and make every image the listing needs.</p>
            <div className="actions">
              <a href="#brief" className="btn">Send a brief</a>
              <a href="#listing" className="btn ghost">See a full listing set</a>
            </div>
          </div>
          <div className="wall" aria-hidden="true">
            {wall.map((col, c) => (
              <div className="col" key={c}>
                {[...col, ...col].map((id, i) => (
                  <img key={i} src={src(id, true)} alt="" width={480} height={480} />
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="band" id="listing">
          <div className="intro">
            <h2>One design in, a full listing out</h2>
            <p>Each image answers a different buyer question. Step through sets we have made.</p>
          </div>
          <ListingViewer />
        </section>

        <section className="band tint" id="range">
          <div className="intro">
            <h2>One product, a whole range</h2>
            <p>Products, custom orders, consistent characters, website images and books. Choose one to see how far it can stretch.</p>
          </div>
          <RangeGallery />
        </section>

        <section className="band red" id="stores">
          <div className="intro">
            <h2>See our designs on sale</h2>
            <p>These stores sell products made with our designs. Open one and look at the live listings.</p>
          </div>
          <div className="stores">
            {stores.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
                <span className="strip">
                  {s.images.map((id) => (
                    <img key={id} src={src(id, true)} alt="" width={480} height={480} loading="lazy" />
                  ))}
                </span>
                <span className="store-text">
                  <strong>{s.name}</strong>
                  <span>{s.text}</span>
                  <u>Visit {s.place}</u>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="band" id="process">
          <div className="intro">
            <h2>From market research to upload-ready images</h2>
            <p>This is how we work on a catalog of more than 100,000 listings. Hand us the whole job, or start at the step you need.</p>
          </div>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <p className="get"><span>You get</span>{s.get}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="band dark">
          <h2>What clients say on Upwork</h2>
          <div className="quotes">
            {quotes.map((q) => (
              <figure key={q.from}>
                <blockquote>{q.text}</blockquote>
                <figcaption>Upwork client, {q.from}</figcaption>
              </figure>
            ))}
          </div>
          <p className="profiles">Read more reviews: <a href={upwork[0]}>Upwork profile 1</a> <a href={upwork[1]}>Upwork profile 2</a></p>
        </section>

        <section className="band" id="thumbnails">
          <div className="intro">
            <h2>YouTube thumbnails</h2>
            <p>Made with a client's team for true-crime videos. The scenes and people are AI-generated, then edited for one clear emotion at phone size.</p>
          </div>
          <div className="making">
            <figure>
              <a href={thumb("mothers")} target="_blank" rel="noopener noreferrer">
                <img src={thumb("mothers", true)} alt="Finished thumbnail: an angry woman, a mugshot and a crying woman, with a bold yellow headline" width={1200} height={675} loading="lazy" />
              </a>
              <figcaption>Finished thumbnail: tighter crops, stronger expressions and a headline</figcaption>
            </figure>
            <figure>
              <img src={thumb("mothers-source-1", true)} alt="Original image of a woman shouting in a courtroom" width={720} height={405} loading="lazy" />
              <img src={thumb("mothers-source-2", true)} alt="Original image of a woman crying in a courtroom" width={720} height={405} loading="lazy" />
              <figcaption>The two images it started from</figcaption>
            </figure>
          </div>
          <div className="yt">
            {thumbnails.map((t) => (
              <a key={t.id} href={thumb(t.id)} target="_blank" rel="noopener noreferrer">
                <img src={thumb(t.id, true)} alt={t.alt} width={720} height={405} loading="lazy" />
              </a>
            ))}
          </div>
        </section>

        <section className="band tint" id="cv">
          <div className="intro">
            <h2>CV design samples</h2>
            <p>My own CV, designed in two styles. Open either one to read it in full.</p>
          </div>
          <div className="cvs">
            {cvSamples.map((c) => (
              <a key={c.name} href={c.href} target="_blank" rel="noopener noreferrer">
                <span className="pages">
                  {c.pages.map((p) => (
                    <img key={p} src={p} alt="" width={720} height={1018} loading="lazy" />
                  ))}
                </span>
                <span className="store-text">
                  <strong>{c.name}</strong>
                  <span>{c.text}</span>
                  <u>Open CV (PDF, 2 MB)</u>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section className="band split" id="questions">
          <h2>Before you ask</h2>
          <div className="faq">
            {faqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </section>

        <section className="band red split" id="brief">
          <div>
            <h2>Size your batch and send it over</h2>
            <p>Tell us the product and how many designs you have in mind. We will reply with a plan and a quote.</p>
            <p>Prefer to chat? <a href={whatsapp}>Message us on WhatsApp</a>.</p>
          </div>
          <BriefForm />
        </section>
      </main>

      <footer>
        <span className="logo">Abdullah Graphics</span>
        <p>Design and listing images for Amazon brands</p>
        <nav aria-label="Contact"><a href={whatsapp}>WhatsApp</a><a href={upwork[0]}>Upwork</a><a href={cv} download>Download CV</a><a href="#brief">Send a brief</a></nav>
      </footer>
    </>
  );
}
