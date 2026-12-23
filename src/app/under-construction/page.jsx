export const metadata = { title: "Under construction | Botree", robots: { index: false } };

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Antonio:wght@700&family=Raleway:wght@700&display=swap"} precedence="default" />
      <link rel="stylesheet" href={"/css/under-construction.css"} precedence="default" />
      <header>
        {" "}
        <a className={"logo"} href={"/"}>
          <img src={"/images/logo.png"} alt={"Botree home"} />
        </a>
        {" "}
      </header>
      <main>
        {" "}
        <div>
          {" "}
          <h1>
            {"Block by block"}
          </h1>
          {" "}
          <p>
            {"This page is under construction. We're still stacking it up."}
          </p>
          {" "}
          <a className={"btn"} href={"/"}>
            {"Back to home"}
          </a>
          {" "}
        </div>
        {" "}
        <svg className={"stack"} viewBox={"1492 462 682 595"} aria-hidden={"true"}>
          {" "}
          <g className={"next"}>
            <rect x={"1682"} y={"491"} width={"301"} height={"115"} rx={"18"} transform={"rotate(-8 1832.5 546)"} fill={"none"} stroke={"#0e0e10"} strokeWidth={"7"} strokeDasharray={"15 9"} />
          </g>
          {" "}
          <rect x={"1648"} y={"667"} width={"370"} height={"121"} rx={"20"} fill={"#fff200"} />
          {" "}
          <rect x={"1557"} y={"801"} width={"269"} height={"121"} rx={"20"} fill={"#ed1164"} />
          {" "}
          <rect x={"1840"} y={"801"} width={"268"} height={"121"} rx={"20"} fill={"#fffdf7"} />
          {" "}
          <rect x={"1492"} y={"936"} width={"218"} height={"121"} rx={"20"} fill={"#0e0e10"} />
          {" "}
          <rect x={"1724"} y={"936"} width={"218"} height={"121"} rx={"20"} fill={"#fff200"} />
          {" "}
          <rect x={"1955"} y={"936"} width={"219"} height={"121"} rx={"20"} fill={"#ed1164"} />
          {" "}
        </svg>
        {" "}
      </main>
      <footer>
        <a href={"mailto:care@botree.in"}>
          {"care@botree.in"}
        </a>
        {" · "}
        <a href={"tel:+919860366311"}>
          {"+91 98603 66311"}
        </a>
      </footer>
    </>
  );
}
