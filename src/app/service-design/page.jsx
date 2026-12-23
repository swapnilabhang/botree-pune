import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "Creative Design | Botree" };

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Antonio:wght@700&family=Raleway:wght@400;500;700&display=swap"} precedence="default" />
      <link rel="stylesheet" href={"/css/services.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/chrome.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/brand.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/detail.css"} precedence="default" />
      <Navbar current="services" />
      <main style={{"--accent":"var(--pink)"}}>
        {" "}
        <header className={"d-hero"}>
          <div className={"d-media"}>
            <img src={"/images/home/hero-design.jpg"} alt={"Creative Design"} />
            <div className={"d-title"}>
              <span>
                {"Creative Design"}
              </span>
              <h1>
                {"Make them stop and look."}
              </h1>
            </div>
          </div>
          <div className={"d-info"}>
            <a className={"back"} href={"/services"}>
              {"All services"}
            </a>
            <p>
              {"Posters, brochures and packaging designed to be understood at a glance."}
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
                {"Posters and flyers"}
              </b>
              {"Clear offers and strong visuals."}
            </li>
            <li>
              <b>
                {"Brochures"}
              </b>
              {"Your products explained page by page."}
            </li>
            <li>
              <b>
                {"Packaging"}
              </b>
              {"Designs that stand out on a shelf."}
            </li>
            <li>
              <b>
                {"Social creatives"}
              </b>
              {"A matching set for your feeds."}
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
                {"Share the brief"}
              </b>
            </li>
            <li>
              <b>
                {"Concept options"}
              </b>
            </li>
            <li>
              <b>
                {"Refine together"}
              </b>
            </li>
            <li>
              <b>
                {"Print-ready files"}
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
                {"How many revisions do we get?"}
              </summary>
              <p>
                {"We agree on the number in the quote before work starts."}
              </p>
            </details>
            <details>
              <summary>
                {"Do you handle printing?"}
              </summary>
              <p>
                {"We give print-ready files and can coordinate with your printer."}
              </p>
            </details>
          </div>
        </section>
        {" "}
        <a className={"next"} style={{"--accent":"var(--yellow)"}} href={"/service-digital"}>
          <small>
            {"Next service"}
          </small>
          {"Digital Marketing"}
        </a>
        {" "}
      </main>
      <Footer />
      <Scripts names={["chrome"]} />
    </>
  );
}
