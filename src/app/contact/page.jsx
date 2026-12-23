import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "Contact | Botree" };

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Antonio:wght@700&family=Raleway:wght@400;500;700&display=swap"} precedence="default" />
      <link rel="stylesheet" href={"/css/services.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/chrome.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/brand.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/contact.css"} precedence="default" />
      <Navbar solid />
      <main className={"contact"}>
        {" "}
        <h1>
          {"Drop us a postcard"}
        </h1>
        {" "}
        <div className={"postcard"}>
          {" "}
          <form className={"pc-form"}>
            {" "}
            <label>
              {"Dear Botree,"}
              <textarea name={"message"} rows={3} required />
            </label>
            {" "}
            <label>
              {"Yours truly"}
              <input type={"text"} name={"name"} autoComplete={"name"} required />
            </label>
            {" "}
            <label>
              {"Contact number"}
              <input type={"tel"} name={"phone"} autoComplete={"tel"} required />
            </label>
            {" "}
            <label>
              {"E-mail"}
              <input type={"email"} name={"email"} autoComplete={"email"} required />
            </label>
            {" "}
            <button type={"submit"}>
              {"Post it"}
            </button>
            {" "}
            <p className={"pc-note"} role={"status"} />
            {" "}
          </form>
          {" "}
          <div className={"pc-to"}>
            {" "}
            <div className={"stamp"} aria-hidden={"true"}>
              <img src={"/images/logo.png"} alt={""} />
            </div>
            {" "}
            <h2>
              {"To: Botree Communications"}
            </h2>
            {" "}
            <address>
              {"Sr. No. 30, 31, Plot No. 10, 1st floor, Megh Malhar Bungalow, Pune–Satara Rd, Dhankawadi, Pune 411043"}
            </address>
            {" "}
            <p>
              <a href={"tel:+919860366311"}>
                {"+91 98603 66311"}
              </a>
              <br />
              <a href={"tel:+912024220409"}>
                {"(020) 2422 0409"}
              </a>
              <br />
              <a href={"mailto:care@botree.in"}>
                {"care@botree.in"}
              </a>
            </p>
            {" "}
            <a href={"https://www.google.com/maps/search/?api=1&query=Botree+Communications+Dhankawadi+Pune"} target={"_blank"} rel={"noopener"}>
              {"Open in Maps"}
            </a>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
        <p className={"cities"}>
          {"Pune · Mumbai · Navi Mumbai · Delhi · Ahmedabad · Nagpur · Boston · Doha · Dubai"}
        </p>
        {" "}
      </main>
      <Footer remoteImages />
      <Scripts names={["chrome","contact"]} />
    </>
  );
}
