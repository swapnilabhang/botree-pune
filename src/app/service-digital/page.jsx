import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "Digital Marketing | Botree" };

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
            <img src={"/images/home/hero-digital.jpg"} alt={"Digital Marketing"} />
            <div className={"d-title"}>
              <span>
                {"Digital Marketing"}
              </span>
              <h1>
                {"Turn scrolls into enquiries."}
              </h1>
            </div>
          </div>
          <div className={"d-info"}>
            <a className={"back"} href={"/services"}>
              {"All services"}
            </a>
            <p>
              {"Search, social and paid ads, planned together and reported in plain language."}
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
                {"SEO"}
              </b>
              {"Help people find you on Google."}
            </li>
            <li>
              <b>
                {"Social media"}
              </b>
              {"A content calendar, posts and replies."}
            </li>
            <li>
              <b>
                {"Google and Meta ads"}
              </b>
              {"Targeted campaigns with a set budget."}
            </li>
            <li>
              <b>
                {"Monthly reports"}
              </b>
              {"What we did, what happened and what is next."}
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
                {"Audit what you have"}
              </b>
            </li>
            <li>
              <b>
                {"Plan the month"}
              </b>
            </li>
            <li>
              <b>
                {"Publish and advertise"}
              </b>
            </li>
            <li>
              <b>
                {"Report and improve"}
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
                {"How soon will we see results?"}
              </summary>
              <p>
                {"Ads can bring visits quickly. SEO usually takes a few months."}
              </p>
            </details>
            <details>
              <summary>
                {"Who owns the ad accounts?"}
              </summary>
              <p>
                {"You should. We work with access that you give us."}
              </p>
            </details>
          </div>
        </section>
        {" "}
        <a className={"next"} style={{"--accent":"var(--teal)"}} href={"/service-web"}>
          <small>
            {"Next service"}
          </small>
          {"Web Design"}
        </a>
        {" "}
      </main>
      <Footer />
      <Scripts names={["chrome"]} />
    </>
  );
}
