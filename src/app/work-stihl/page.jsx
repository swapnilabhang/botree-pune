import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "STIHL | Botree" };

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
            <h1>
              {"STIHL"}
            </h1>
            <p className={"c-pill"}>
              {"Brand promotion and advertising"}
            </p>
          </header>
          {" "}
          <section className={"flowbox"} aria-label={"Campaign creatives"} aria-roledescription={"carousel"}>
            {" "}
            <div className={"stage"} />
            {" "}
            <ul className={"thumbs"}>
              {" "}
              <li>
                <button type={"button"} aria-current={"true"}>
                  <img src={"/images/all_work/stihl/01.jpg"} alt={"STIHL creative 1"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/02.jpg"} alt={"STIHL creative 2"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/03.jpg"} alt={"STIHL creative 3"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/04.jpg"} alt={"STIHL creative 4"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/05.jpg"} alt={"STIHL creative 5"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/06.jpg"} alt={"STIHL creative 6"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/07.jpg"} alt={"STIHL creative 7"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/08.jpg"} alt={"STIHL creative 8"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/09.jpg"} alt={"STIHL creative 9"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/10.jpg"} alt={"STIHL creative 10"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/11.jpg"} alt={"STIHL creative 11"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/12.jpg"} alt={"STIHL creative 12"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/13.jpg"} alt={"STIHL creative 13"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/14.jpg"} alt={"STIHL creative 14"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/15.jpg"} alt={"STIHL creative 15"} />
                </button>
              </li>
              {" "}
              <li>
                <button type={"button"}>
                  <img src={"/images/all_work/stihl/16.jpg"} alt={"STIHL creative 16"} />
                </button>
              </li>
              {" "}
            </ul>
            {" "}
          </section>
          {" "}
        </div>
        {" "}
        <div className={"story"}>
          {" "}
          <section>
            <h2>
              {"The problem"}
            </h2>
            <p>
              {"STIHL aimed to connect with India’s vast farming community through a multi-lingual, seasonal campaign. The challenge — how to simplify messaging across cultures and literacy levels while maintaining brand consistency."}
            </p>
          </section>
          {" "}
          <section>
            <h2>
              {"The solution"}
            </h2>
            <p>
              {"We crafted a regionally-adapted campaign aligned with farming seasons and local festivals. Using visuals and clear language, we drove awareness, boosted sales, and positioned STIHL as a trusted name in Indian agriculture."}
            </p>
          </section>
          {" "}
        </div>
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
          <ul className={"folders"}>
            {" "}
            <li className={"folder"}>
              <h2>
                {"JSW Infrastructure"}
              </h2>
              <div>
                <a href={"/work-detail?project=jsw"}>
                  <img src={"/images/work/jsw.jpg"} alt={"JSW Infrastructure"} loading={"lazy"} />
                </a>
              </div>
            </li>
            {" "}
            <li className={"folder"}>
              <h2>
                {"Keuco"}
              </h2>
              <div>
                <a href={"/work-detail?project=keuco"}>
                  <img src={"/images/work/keuco.jpg"} alt={"Keuco"} loading={"lazy"} />
                </a>
              </div>
            </li>
            {" "}
            <li className={"folder"}>
              <h2>
                {"R City Mall & R Mall"}
              </h2>
              <div>
                <a href={"/work-detail?project=r-city"}>
                  <img src={"/images/work/rcity.jpg"} alt={"R City Mall & R Mall"} loading={"lazy"} />
                </a>
              </div>
            </li>
            {" "}
          </ul>
          {" "}
        </section>
        {" "}
      </main>
      <Footer remoteImages />
      <Scripts names={["chrome","case"]} />
    </>
  );
}
