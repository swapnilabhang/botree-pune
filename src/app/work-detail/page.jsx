import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "Work Details | Botree" };

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Antonio:wght@700&family=Raleway:wght@400;500;700&display=swap"} precedence="default" />
      <link rel="stylesheet" href={"/css/services.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/chrome.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/brand.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/work.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/case.css"} precedence="default" />
      <Navbar current="work" />
      <main className={"case"}>
        {" "}
        <div className={"c-view"}>
          {" "}
          <header className={"c-head"}>
            <h1 id={"case-title"}>
              {"Work"}
            </h1>
            <p className={"c-pill"} id={"case-pill"}>
              {"Brand promotion and advertising"}
            </p>
          </header>
          {" "}
          <section className={"flowbox"} aria-label={"Campaign creatives"} aria-roledescription={"carousel"}>
            {" "}
            <div className={"stage"} />
            {" "}
            <ul className={"thumbs"} />
            {" "}
          </section>
          {" "}
        </div>
        {" "}
        <div className={"story"} hidden />
        {" "}
        <section className={"related"} aria-labelledby={"related-title"}>
          {" "}
          <div className={"r-head"}>
            <h2 id={"related-title"}>
              {"Related work"}
            </h2>
            <a href={"/work"}>
              {"View all work"}
            </a>
          </div>
          {" "}
          <ul className={"folders"} id={"related-folders"} />
          {" "}
        </section>
        {" "}
      </main>
      <Footer remoteImages />
      <Scripts names={["chrome","work-data","work-detail","case"]} />
    </>
  );
}
