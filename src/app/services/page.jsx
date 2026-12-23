import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "Services | Botree" };

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Antonio:wght@700&family=Raleway:wght@400;500;700&display=swap"} precedence="default" />
      <link rel="stylesheet" href={"/css/services.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/chrome.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/brand.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/demos.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/fx.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/detail.css"} precedence="default" />
      <Navbar current="services" />
      <main>
        {" "}
        <header className={"sv-hero"}>
          <h1>
            {"Big ideas."}
            <br />
            {"Five ways"}
            <br />
            {"to use them."}
          </h1>
          <nav className={"chips"} aria-label={"Services"}>
            <a href={"#advertising"}>
              {"Advertising & Marketing"}
            </a>
            <a href={"#branding"}>
              {"Branding & Strategy"}
            </a>
            <a href={"#design"}>
              {"Creative Design"}
            </a>
            <a href={"#digital"}>
              {"Digital Marketing"}
            </a>
            <a href={"#web"}>
              {"Web Design"}
            </a>
          </nav>
        </header>
        {" "}
        <section className={"stack"}>
          <article className={"card c0"} id={"advertising"} style={{"--k":"0"}}>
            {" "}
            <div className={"c-text"}>
              <p className={"c-name"}>
                {"Advertising & Marketing"}
              </p>
              <h2>
                {"Get seen by the right people."}
              </h2>
              <p>
                {"Campaigns planned around where your customers already are."}
              </p>
              <ul>
                <li>
                  {"Campaign ideas"}
                </li>
                <li>
                  {"Print and outdoor ads"}
                </li>
                <li>
                  {"Media planning"}
                </li>
                <li>
                  {"Mall and retail promotions"}
                </li>
              </ul>
              <a className={"c-btn"} href={"#contact"}>
                {"Start a project"}
              </a>
              <a className={"view"} href={"/service-advertising"}>
                {"View details"}
              </a>
            </div>
            {" "}
            <div className={"media"}>
              <img src={"/images/home/service-advertising.jpg"} alt={""} loading={"lazy"} />
              <div aria-hidden={"true"} className={"demo ad"}>
                {"Your brand here"}
              </div>
            </div>
            {" "}
          </article>
          <article className={"card c1"} id={"branding"} style={{"--k":"1"}}>
            {" "}
            <div className={"c-text"}>
              <p className={"c-name"}>
                {"Branding & Strategy"}
              </p>
              <h2>
                {"Be the name they remember."}
              </h2>
              <p>
                {"A clear identity and a plan to help your business stand out."}
              </p>
              <ul>
                <li>
                  {"Logo and identity"}
                </li>
                <li>
                  {"Brand guidelines"}
                </li>
                <li>
                  {"Positioning"}
                </li>
                <li>
                  {"Naming and taglines"}
                </li>
              </ul>
              <a className={"c-btn"} href={"#contact"}>
                {"Start a project"}
              </a>
              <a className={"view"} href={"/service-branding"}>
                {"View details"}
              </a>
            </div>
            {" "}
            <div className={"media"}>
              <img src={"/images/home/service-branding.jpg"} alt={""} loading={"lazy"} />
              <div aria-hidden={"true"} className={"demo brand"}>
                <span className={"mark"}>
                  {"B"}
                </span>
                <span>
                  {"One logo, many moods"}
                </span>
              </div>
            </div>
            {" "}
          </article>
          <article className={"card c2"} id={"design"} style={{"--k":"2"}}>
            {" "}
            <div className={"c-text"}>
              <p className={"c-name"}>
                {"Creative Design"}
              </p>
              <h2>
                {"Make them stop and look."}
              </h2>
              <p>
                {"Posters, brochures and visuals that communicate with impact."}
              </p>
              <ul>
                <li>
                  {"Posters and flyers"}
                </li>
                <li>
                  {"Brochures"}
                </li>
                <li>
                  {"Packaging"}
                </li>
                <li>
                  {"Social creatives"}
                </li>
              </ul>
              <a className={"c-btn"} href={"#contact"}>
                {"Start a project"}
              </a>
              <a className={"view"} href={"/service-design"}>
                {"View details"}
              </a>
            </div>
            {" "}
            <div className={"media"}>
              <img src={"/images/home/service-design.jpg"} alt={""} loading={"lazy"} />
              <div aria-hidden={"true"} className={"demo poster"}>
                <i />
                <i />
                <i />
              </div>
            </div>
            {" "}
          </article>
          <article className={"card c3"} id={"digital"} style={{"--k":"3"}}>
            {" "}
            <div className={"c-text"}>
              <p className={"c-name"}>
                {"Digital Marketing"}
              </p>
              <h2>
                {"Turn scrolls into enquiries."}
              </h2>
              <p>
                {"SEO, social media and online ads that bring in enquiries."}
              </p>
              <ul>
                <li>
                  {"SEO"}
                </li>
                <li>
                  {"Social media"}
                </li>
                <li>
                  {"Google and Meta ads"}
                </li>
                <li>
                  {"Monthly reports"}
                </li>
              </ul>
              <a className={"c-btn"} href={"#contact"}>
                {"Start a project"}
              </a>
              <a className={"view"} href={"/service-digital"}>
                {"View details"}
              </a>
            </div>
            {" "}
            <div className={"media"}>
              <img src={"/images/home/service-digital.jpg"} alt={""} loading={"lazy"} />
            </div>
            {" "}
          </article>
          <article className={"card c4"} id={"web"} style={{"--k":"4"}}>
            {" "}
            <div className={"c-text"}>
              <p className={"c-name"}>
                {"Web Design"}
              </p>
              <h2>
                {"A website that works for you."}
              </h2>
              <p>
                {"Fast, responsive websites built around your business goals."}
              </p>
              <ul>
                <li>
                  {"Business websites"}
                </li>
                <li>
                  {"Online stores"}
                </li>
                <li>
                  {"Landing pages"}
                </li>
                <li>
                  {"Maintenance"}
                </li>
              </ul>
              <a className={"c-btn"} href={"#contact"}>
                {"Start a project"}
              </a>
              <a className={"view"} href={"/service-web"}>
                {"View details"}
              </a>
            </div>
            {" "}
            <div className={"media"}>
              <img src={"/images/home/service-web.jpg"} alt={""} loading={"lazy"} />
              <div aria-hidden={"true"} className={"demo web"}>
                <b />
                <div className={"screen"}>
                  <div className={"page"}>
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              </div>
            </div>
            {" "}
          </article>
        </section>
        {" "}
        <section className={"steps"}>
          <h2>
            {"How we work"}
          </h2>
          <ol>
            <li>
              <b>
                {"Listen"}
              </b>
              <span>
                {"We learn about your business, customers and goals."}
              </span>
            </li>
            <li>
              <b>
                {"Plan"}
              </b>
              <span>
                {"We agree on the scope, timeline and budget."}
              </span>
            </li>
            <li>
              <b>
                {"Create"}
              </b>
              <span>
                {"We design and build, and share drafts for your feedback."}
              </span>
            </li>
            <li>
              <b>
                {"Launch"}
              </b>
              <span>
                {"We go live, watch the results and improve."}
              </span>
            </li>
          </ol>
        </section>
        {" "}
      </main>
      <Footer />
      <Scripts names={["chrome","demos","fx"]} />
    </>
  );
}
