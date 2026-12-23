export default function Footer({ remoteImages = false }) {
  return (
    <footer className={"foot"} id={"contact"}>
      {" "}
      <div className={"foot-top"}>
        <h2>
          {"Got a brand"}
          <br />
          {"to build?"}
        </h2>
        <a className={"foot-cta"} href={"mailto:care@botree.in"}>
          {"Start a project"}
        </a>
      </div>
      {" "}
      <div className={"foot-cols"}>
        {" "}
        <div>
          <h3>
            {"Services"}
          </h3>
          <ul>
            <li>
              <a href={"/service-advertising"} data-img={remoteImages ? "1579027974112-70eb878806c7" : "/images/home/hero-advertising.jpg"}>
                {"Advertising & Marketing"}
              </a>
            </li>
            <li>
              <a href={"/service-branding"} data-img={remoteImages ? "1636247499734-893da2bcfc1c" : "/images/home/hero-branding.jpg"}>
                {"Branding & Strategy"}
              </a>
            </li>
            <li>
              <a href={"/service-design"} data-img={remoteImages ? "1561070791-36c11767b26a" : "/images/home/hero-design.jpg"}>
                {"Creative Design"}
              </a>
            </li>
            <li>
              <a href={"/service-digital"} data-img={remoteImages ? "1557838923-2985c318be48" : "/images/home/hero-digital.jpg"}>
                {"Digital Marketing"}
              </a>
            </li>
            <li>
              <a href={"/service-web"} data-img={remoteImages ? "1558655146-d09347e92766" : "/images/home/hero-web.jpg"}>
                {"Web Design"}
              </a>
            </li>
          </ul>
        </div>
        {" "}
        <div>
          <h3>
            {"Explore"}
          </h3>
          <ul>
            <li>
              <a href={"/#about"}>
                {"About"}
              </a>
            </li>
            <li>
              <a href={"/work"}>
                {"Work"}
              </a>
            </li>
            <li>
              <a href={"/blog"}>
                {"Blog"}
              </a>
            </li>
          </ul>
        </div>
        {" "}
        <div>
          <h3>
            {"Contact"}
          </h3>
          <ul>
            <li>
              <a href={"mailto:care@botree.in"}>
                {"care@botree.in"}
              </a>
            </li>
            <li>
              <a href={"tel:+919860366311"}>
                {"+91 98603 66311"}
              </a>
            </li>
            <li>
              <a href={"/under-construction"}>
                {"Instagram"}
              </a>
            </li>
            <li>
              <a href={"/under-construction"}>
                {"LinkedIn"}
              </a>
            </li>
          </ul>
        </div>
        {" "}
      </div>
      {" "}
      <span className={"foot-word"} aria-hidden={"true"}>
        {"Botree"}
      </span>
      {" "}
      <div className={"foot-base"}>
        <span>
          {"© "}
          <span className={"year"}>
            {"2026"}
          </span>
          {" Botree"}
        </span>
        <button className={"to-top"} type={"button"}>
          {"Back to top ↑"}
        </button>
      </div>
      {" "}
    </footer>
  );
}
