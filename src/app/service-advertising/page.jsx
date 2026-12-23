import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "Advertising & Marketing | Botree" };

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Antonio:wght@700&family=Raleway:wght@400;500;700&display=swap"} precedence="default" />
      <link rel="stylesheet" href={"/css/services.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/chrome.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/brand.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/detail.css"} precedence="default" />
      <Navbar current="services" />
      <main style={{"--accent":"var(--yellow)"}}>
        {" "}
        <header className={"d-hero"}>
          <div className={"d-media"}>
            <img src={"/images/home/hero-advertising.jpg"} alt={"Advertising & Marketing"} />
            <div className={"d-title"}>
              <span>
                {"Advertising & Marketing"}
              </span>
              <h1>
                {"Get seen by the right people."}
              </h1>
            </div>
          </div>
          <div className={"d-info"}>
            <a className={"back"} href={"/services"}>
              {"All services"}
            </a>
            <p>
              {"We plan campaigns around where your customers already are, then design every piece so it says one clear thing."}
            </p>
            <a className={"c-btn"} href={"#contact"}>
              {"Start a project"}
            </a>
          </div>
        </header>
        {" "}
        <section className={"sec"}>
          <h2>
            {"What you get"}
          </h2>
          <ul className={"get"}>
            <li>
              <b>
                {"Campaign ideas"}
              </b>
              {"One central idea that works across every format."}
            </li>
            <li>
              <b>
                {"Print and outdoor"}
              </b>
              {"Hoardings, press ads and standees."}
            </li>
            <li>
              <b>
                {"Media planning"}
              </b>
              {"Where and when to run, within your budget."}
            </li>
            <li>
              <b>
                {"Retail promotions"}
              </b>
              {"Mall and in-store activity that brings footfall."}
            </li>
          </ul>
        </section>
        {" "}
        <section className={"sec"}>
          <h2>
            {"How it goes"}
          </h2>
          <ol className={"flow"}>
            <li>
              <b>
                {"Understand the audience"}
              </b>
            </li>
            <li>
              <b>
                {"Shape the idea"}
              </b>
            </li>
            <li>
              <b>
                {"Design the creatives"}
              </b>
            </li>
            <li>
              <b>
                {"Run and review"}
              </b>
            </li>
          </ol>
        </section>
        {" "}
        <section className={"sec faq"}>
          <div>
            <h2>
              {"Questions"}
            </h2>
            <p>
              {"Quick answers before we start."}
            </p>
          </div>
          <div>
            <details open>
              <summary>
                {"How early should we plan?"}
              </summary>
              <p>
                {"Start a few weeks before your launch or sale, so there is time for feedback and printing."}
              </p>
            </details>
            <details>
              <summary>
                {"Is media cost included?"}
              </summary>
              <p>
                {"Media is usually billed separately. We confirm it in the quote."}
              </p>
            </details>
          </div>
        </section>
        {" "}
        <a className={"next"} style={{"--accent":"var(--teal)"}} href={"/service-branding"}>
          <small>
            {"Next service"}
          </small>
          {"Branding & Strategy"}
        </a>
        {" "}
      </main>
      <Footer />
      <Scripts names={["chrome"]} />
    </>
  );
}
