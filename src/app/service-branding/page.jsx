import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "Branding & Strategy | Botree" };

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Antonio:wght@700&family=Raleway:wght@400;500;700&display=swap"} precedence="default" />
      <link rel="stylesheet" href={"/css/services.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/chrome.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/brand.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/detail.css"} precedence="default" />
      <Navbar current="services" />
      <main style={{"--accent":"var(--teal)"}}>
        {" "}
        <header className={"d-hero"}>
          <div className={"d-media"}>
            <img src={"/images/home/hero-branding.jpg"} alt={"Branding & Strategy"} />
            <div className={"d-title"}>
              <span>
                {"Branding & Strategy"}
              </span>
              <h1>
                {"Be the name they remember."}
              </h1>
            </div>
          </div>
          <div className={"d-info"}>
            <a className={"back"} href={"/services"}>
              {"All services"}
            </a>
            <p>
              {"We define what you stand for and give it a look and a voice your team can use every day."}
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
                {"Logo and identity"}
              </b>
              {"Logo, colours and typefaces."}
            </li>
            <li>
              <b>
                {"Brand guidelines"}
              </b>
              {"A simple rulebook that keeps things consistent."}
            </li>
            <li>
              <b>
                {"Positioning"}
              </b>
              {"Who you are for and why they should pick you."}
            </li>
            <li>
              <b>
                {"Naming and taglines"}
              </b>
              {"Short words people can repeat."}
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
                {"Discovery talk"}
              </b>
            </li>
            <li>
              <b>
                {"Positioning"}
              </b>
            </li>
            <li>
              <b>
                {"Identity design"}
              </b>
            </li>
            <li>
              <b>
                {"Handover"}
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
                {"Can you refresh an existing logo?"}
              </summary>
              <p>
                {"Yes. We can keep what people already recognise and improve the rest."}
              </p>
            </details>
            <details>
              <summary>
                {"What files do we get?"}
              </summary>
              <p>
                {"Vector and image files for print and screen."}
              </p>
            </details>
          </div>
        </section>
        {" "}
        <a className={"next"} style={{"--accent":"var(--pink)"}} href={"/service-design"}>
          <small>
            {"Next service"}
          </small>
          {"Creative Design"}
        </a>
        {" "}
      </main>
      <Footer />
      <Scripts names={["chrome"]} />
    </>
  );
}
