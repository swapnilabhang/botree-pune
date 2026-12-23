import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "Web Design | Botree" };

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
            <img src={"/images/home/hero-web.jpg"} alt={"Web Design"} />
            <div className={"d-title"}>
              <span>
                {"Web Design"}
              </span>
              <h1>
                {"A website that works for you."}
              </h1>
            </div>
          </div>
          <div className={"d-info"}>
            <a className={"back"} href={"/services"}>
              {"All services"}
            </a>
            <p>
              {"Fast, responsive websites that make it easy for visitors to contact you or buy."}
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
                {"Business websites"}
              </b>
              {"Show your work and collect enquiries."}
            </li>
            <li>
              <b>
                {"Online stores"}
              </b>
              {"Products, cart and payments."}
            </li>
            <li>
              <b>
                {"Landing pages"}
              </b>
              {"One page for one campaign."}
            </li>
            <li>
              <b>
                {"Maintenance"}
              </b>
              {"Updates, backups and fixes."}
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
                {"Plan the pages"}
              </b>
            </li>
            <li>
              <b>
                {"Design"}
              </b>
            </li>
            <li>
              <b>
                {"Build and test"}
              </b>
            </li>
            <li>
              <b>
                {"Go live"}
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
                {"Will it work on mobile?"}
              </summary>
              <p>
                {"Yes, every page is designed for phones, tablets and desktops."}
              </p>
            </details>
            <details>
              <summary>
                {"Are domain and hosting included?"}
              </summary>
              <p>
                {"They are usually separate yearly costs. We confirm them in the quote."}
              </p>
            </details>
          </div>
        </section>
        {" "}
        <a className={"next"} style={{"--accent":"var(--yellow)"}} href={"/service-advertising"}>
          <small>
            {"Next service"}
          </small>
          {"Advertising & Marketing"}
        </a>
        {" "}
      </main>
      <Footer />
      <Scripts names={["chrome"]} />
    </>
  );
}
