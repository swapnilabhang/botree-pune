export default function Navbar({ current, solid = false }) {
  return (
    <div className={"nav"} data-solid={solid ? "true" : "false"}>
      {" "}
      <a className={"nav-logo"} href={"/"}>
        <img src={"/images/logo.png"} alt={"Botree home"} />
      </a>
      {" "}
      <button className={"nav-toggle"} type={"button"} aria-label={"Open menu"} aria-expanded={"false"} aria-controls={"nav-menu"}>
        <span />
        <span />
        <span />
      </button>
      {" "}
      <nav className={"nav-menu"} id={"nav-menu"}>
        {" "}
        <a href={"/#about"}>
          {"About"}
        </a>
        {" "}
        <a href={"/services"} aria-current={current === "services" ? "page" : undefined}>
          {"Services"}
        </a>
        {" "}
        <a href={"/work"} aria-current={current === "work" ? "page" : undefined}>
          {"Work"}
        </a>
        {" "}
        <a href={"/blog"} aria-current={current === "blog" ? "page" : undefined}>
          {"Blog"}
        </a>
        {" "}
        <a className={"nav-cta"} href={"/contact"}>
          {"Let's talk"}
        </a>
        {" "}
      </nav>
      {" "}
    </div>
  );
}
