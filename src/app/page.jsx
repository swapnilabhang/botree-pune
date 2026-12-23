import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "Botree" };

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Montserrat:wght@600&family=Poppins:wght@600&family=Anton&family=Inter:wght@500;600&family=Marck+Script&family=Space+Grotesk:wght@700&family=Antonio:wght@700&family=DM+Mono&family=Raleway:wght@400;500&display=swap"} precedence="default" />
      <link rel="stylesheet" href={"/css/style.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/chrome.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/brand.css"} precedence="default" />
      <Navbar />
      <main className={"hero"}>
        {" "}
        {/* Images badalnyasathi css/style.css madhil .bg-1 te .bg-5 paha */}
        {" "}
        <div className={"bg bg-1 active"} />
        {" "}
        <div className={"bg bg-2"} />
        {" "}
        <div className={"bg bg-3"} />
        {" "}
        <div className={"bg bg-4"} />
        {" "}
        <div className={"bg bg-5"} />
        {" "}
        <div className={"shade"} />
        {" "}
        <section className={"cols"}>
          {" "}
          <a className={"col"} href={"/service-advertising"}>
            <h2>
              {"Advertising & Marketing"}
            </h2>
            <p>
              {"Campaigns that put your brand in front of the right people."}
            </p>
          </a>
          {" "}
          <a className={"col"} href={"/service-branding"}>
            <h2>
              {"Branding & Strategy"}
            </h2>
            <p>
              {"A clear identity and a plan to help your business stand out."}
            </p>
          </a>
          {" "}
          <a className={"col"} href={"/service-design"}>
            <h2>
              {"Creative Design"}
            </h2>
            <p>
              {"Posters, brochures and visuals that communicate with impact."}
            </p>
          </a>
          {" "}
          <a className={"col"} href={"/service-digital"}>
            <h2>
              {"Digital Marketing"}
            </h2>
            <p>
              {"SEO, social media and online ads that bring in enquiries."}
            </p>
          </a>
          {" "}
          <a className={"col"} href={"/service-web"}>
            <h2>
              {"Web Design"}
            </h2>
            <p>
              {"Fast, responsive websites built around your business goals."}
            </p>
          </a>
          {" "}
        </section>
        {" "}
      </main>
      <section className={"about"} id={"about"}>
        {" "}
        <div className={"about-head"}>
          {" "}
          <span className={"tag"}>
            {"ABOUT US"}
          </span>
          {" "}
          <h2>
            {"Creative ideas"}
            <br />
            <em>
              {"designed"}
            </em>
            {" to grow your"}
            <br />
            {"business."}
          </h2>
          {" "}
        </div>
        {" "}
        <div className={"about-num"}>
          {" "}
          <strong>
            <span className={"count"} data-target={"5"}>
              {"5"}
            </span>
            {"+"}
          </strong>
          {" "}
          <svg className={"swoosh"} viewBox={"0 0 260 90"} aria-hidden={"true"}>
            <path d={"M8 84C60 34 140 8 250 14M250 14C170 14 95 34 40 66"} />
          </svg>
          {" "}
          <svg className={"arrow"} viewBox={"0 0 90 75"} aria-hidden={"true"}>
            <path d={"M5 68C2 35 25 12 50 20S62 58 50 52 48 28 82 8M66 7l16 1-6 15"} />
          </svg>
          {" "}
        </div>
        {" "}
        <div className={"about-text"}>
          {" "}
          <p className={"note"}>
            {"Everything your brand"}
            <br />
            {"needs, under one roof"}
          </p>
          {" "}
          <p className={"lead"}>
            {"Whether you need branding, a new website or digital marketing, "}
            <span>
              {"we plan, design and deliver it together so your brand stays consistent everywhere."}
            </span>
          </p>
          {" "}
          <ul>
            <li>
              {"STRATEGY"}
            </li>
            <li>
              {"DESIGN"}
            </li>
            <li>
              {"MARKETING"}
            </li>
          </ul>
          {" "}
        </div>
        {" "}
      </section>
      <section className={"services"} id={"services"}>
        {" "}
        <div className={"s-head"}>
          <p>
            {"Our Services"}
          </p>
          <h2>
            {"Empowering"}
            <br />
            {"brands"}
            <br />
            {"through"}
            <br />
            {"creativity."}
          </h2>
        </div>
        {" "}
        <div className={"s-list"}>
          {" "}
          <article className={"s-row"}>
            {" "}
            <div className={"s-pic"}>
              {" "}
              <img src={"/images/home/service-advertising.jpg"} alt={"Advertising & Marketing"} loading={"lazy"} />
              {" "}
              <svg className={"s-arrow"} viewBox={"0 0 110 80"} aria-hidden={"true"}>
                <path d={"M5 5C30 25 45 50 40 65S18 62 24 40s50-5 80 30M88 70l17 7-3-19"} />
              </svg>
              {" "}
            </div>
            {" "}
            <div className={"s-card"}>
              <span className={"s-count"}>
                {"1/5"}
              </span>
              <h3>
                {"Advertising & Marketing"}
              </h3>
              <span className={"s-tag"} style={{background:"#fff200"}}>
                {"Marketing"}
              </span>
              <p>
                {"Campaigns that put your brand in front of the right people."}
              </p>
            </div>
            {" "}
          </article>
          {" "}
          <article className={"s-row"}>
            {" "}
            <div className={"s-pic"}>
              {" "}
              <img src={"/images/home/service-branding.jpg"} alt={"Branding & Strategy"} loading={"lazy"} />
              {" "}
              <svg className={"s-arrow"} viewBox={"0 0 110 80"} aria-hidden={"true"}>
                <path d={"M5 5C30 25 45 50 40 65S18 62 24 40s50-5 80 30M88 70l17 7-3-19"} />
              </svg>
              {" "}
            </div>
            {" "}
            <div className={"s-card"}>
              <span className={"s-count"}>
                {"2/5"}
              </span>
              <h3>
                {"Branding & Strategy"}
              </h3>
              <span className={"s-tag"} style={{background:"#47a5ae"}}>
                {"Branding"}
              </span>
              <p>
                {"A clear identity and a plan to help your business stand out."}
              </p>
            </div>
            {" "}
          </article>
          {" "}
          <article className={"s-row"}>
            {" "}
            <div className={"s-pic"}>
              {" "}
              <img src={"/images/home/service-design.jpg"} alt={"Creative Design"} loading={"lazy"} />
              {" "}
              <svg className={"s-arrow"} viewBox={"0 0 110 80"} aria-hidden={"true"}>
                <path d={"M5 5C30 25 45 50 40 65S18 62 24 40s50-5 80 30M88 70l17 7-3-19"} />
              </svg>
              {" "}
            </div>
            {" "}
            <div className={"s-card"}>
              <span className={"s-count"}>
                {"3/5"}
              </span>
              <h3>
                {"Creative Design"}
              </h3>
              <span className={"s-tag"} style={{background:"#ed1164",color:"#fff"}}>
                {"Design"}
              </span>
              <p>
                {"Posters, brochures and visuals that communicate with impact."}
              </p>
            </div>
            {" "}
          </article>
          {" "}
          <article className={"s-row"}>
            {" "}
            <div className={"s-pic"}>
              {" "}
              <img src={"/images/home/service-digital.jpg"} alt={"Digital Marketing"} loading={"lazy"} />
              {" "}
              <svg className={"s-arrow"} viewBox={"0 0 110 80"} aria-hidden={"true"}>
                <path d={"M5 5C30 25 45 50 40 65S18 62 24 40s50-5 80 30M88 70l17 7-3-19"} />
              </svg>
              {" "}
            </div>
            {" "}
            <div className={"s-card"}>
              <span className={"s-count"}>
                {"4/5"}
              </span>
              <h3>
                {"Digital Marketing"}
              </h3>
              <span className={"s-tag"} style={{background:"#fff200"}}>
                {"Digital"}
              </span>
              <p>
                {"SEO, social media and online ads that bring in enquiries."}
              </p>
            </div>
            {" "}
          </article>
          {" "}
          <article className={"s-row"}>
            {" "}
            <div className={"s-pic"}>
              {" "}
              <img src={"/images/home/service-web.jpg"} alt={"Website Design & Development"} loading={"lazy"} />
              {" "}
              <svg className={"s-arrow"} viewBox={"0 0 110 80"} aria-hidden={"true"}>
                <path d={"M5 5C30 25 45 50 40 65S18 62 24 40s50-5 80 30M88 70l17 7-3-19"} />
              </svg>
              {" "}
            </div>
            {" "}
            <div className={"s-card"}>
              <span className={"s-count"}>
                {"5/5"}
              </span>
              <h3>
                {"Website Design & Development"}
              </h3>
              <span className={"s-tag"} style={{background:"#47a5ae"}}>
                {"Web"}
              </span>
              <p>
                {"Fast, responsive websites built around your business goals."}
              </p>
            </div>
            {" "}
          </article>
          {" "}
        </div>
        {" "}
      </section>
      <div className={"marquee"}>
        {" "}
        <div className={"m-track"}>
          <ul>
            <li>
              {"Advertising & Marketing"}
            </li>
            <li>
              {"Branding & Strategy"}
            </li>
            <li>
              {"Creative Design"}
            </li>
            <li>
              {"Digital Marketing"}
            </li>
            <li>
              {"Website Design & Development"}
            </li>
          </ul>
          <ul aria-hidden={"true"}>
            <li>
              {"Advertising & Marketing"}
            </li>
            <li>
              {"Branding & Strategy"}
            </li>
            <li>
              {"Creative Design"}
            </li>
            <li>
              {"Digital Marketing"}
            </li>
            <li>
              {"Website Design & Development"}
            </li>
          </ul>
        </div>
        {" "}
      </div>
      <section className={"work"} id={"work"}>
        {" "}
        <div className={"work-stick"}>
          {" "}
          <h2>
            {"FEATURED PROJECTS"}
          </h2>
          {" "}
          <div className={"word"} aria-label={"Work"}>
            {" "}
            <span aria-hidden={"true"}>
              {"WO"}
            </span>
            {" "}
            <div className={"reveal"}>
              {" "}
              <video src={"/videos/work.mp4"} muted loop autoPlay playsInline />
              {" "}
            </div>
            {" "}
            <span aria-hidden={"true"}>
              {"RK"}
            </span>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      <section className={"projects"}>
        {" "}
        <article className={"project"}>
          {" "}
          <div className={"info"}>
            <h3>
              {"KEUCO"}
            </h3>
            <p>
              {"Branding"}
            </p>
            <p className={"desc"}>
              {"A calm, spacious visual created around premium bathroom living. Soft whites, flowing curves and natural light keep the mood serene. The clean composition lets the fittings and the setting speak for themselves."}
            </p>
            <a href={"/under-construction"}>
              {"View project"}
            </a>
          </div>
          {" "}
          <div className={"shot"}>
            <img src={"/images/keuco.jpg"} alt={"KEUCO creative"} loading={"lazy"} />
          </div>
          {" "}
        </article>
        {" "}
        <article className={"project"}>
          {" "}
          <div className={"info"}>
            <h3>
              {"METRO JUNCTION"}
              <br />
              {"MALL"}
            </h3>
            <p>
              {"Branding"}
            </p>
            <p className={"desc"}>
              {"A bold fashion creative set against a warm coral backdrop. Floating clouds carry footwear, eyewear and a handbag around the model. The playful layout brings the shopping experience together in one frame."}
            </p>
            <a href={"/under-construction"}>
              {"View project"}
            </a>
          </div>
          {" "}
          <div className={"shot"}>
            <img src={"/images/metro-junction.jpg"} alt={"METRO JUNCTION MALL creative"} loading={"lazy"} />
          </div>
          {" "}
        </article>
        {" "}
        <article className={"project"}>
          {" "}
          <div className={"info"}>
            <h3>
              {"R CITY MALL"}
              <br />
              {"& R MALL"}
            </h3>
            <p>
              {"Branding"}
            </p>
            <p className={"desc"}>
              {"An artistic fashion visual that blends photography with paper-cut illustration. Birds, blossoms and greenery grow around denim styling. The open white space gives every detail room to stand out."}
            </p>
            <a href={"/under-construction"}>
              {"View project"}
            </a>
          </div>
          {" "}
          <div className={"shot"}>
            <img src={"/images/r-city.jpg"} alt={"R CITY MALL & R MALL creative"} loading={"lazy"} />
          </div>
          {" "}
        </article>
        {" "}
        <article className={"project"}>
          {" "}
          <div className={"info"}>
            <h3>
              {"STIHL"}
              <br />
              {"INDIA"}
            </h3>
            <p>
              {"Branding"}
            </p>
            <p className={"desc"}>
              {"A product-led campaign visual built on a bright orange background. The brush cutter takes centre stage, with a miniature landscape showing it in use. Strong colour and depth make the message easy to read."}
            </p>
            <a href={"/under-construction"}>
              {"View project"}
            </a>
          </div>
          {" "}
          <div className={"shot"}>
            <img src={"/images/stihl-india.jpg"} alt={"STIHL INDIA creative"} loading={"lazy"} />
          </div>
          {" "}
        </article>
        {" "}
        <article className={"project"}>
          {" "}
          <div className={"info"}>
            <h3>
              {"THE GREAT"}
              <br />
              {"ESCAPE"}
            </h3>
            <p>
              {"Branding"}
            </p>
            <p className={"desc"}>
              {"A character-driven creative made with a handcrafted clay figure. The sunny yellow backdrop and simple framing keep all attention on the expression. It is a light, humorous approach that is easy to remember."}
            </p>
            <a href={"/under-construction"}>
              {"View project"}
            </a>
          </div>
          {" "}
          <div className={"shot"}>
            <img src={"/images/great-escape.jpg"} alt={"THE GREAT ESCAPE creative"} loading={"lazy"} />
          </div>
          {" "}
        </article>
        {" "}
        <article className={"project"}>
          {" "}
          <div className={"info"}>
            <h3>
              {"JSW"}
              <br />
              {"INFRASTRUCTURE"}
            </h3>
            <p>
              {"Branding"}
            </p>
            <p className={"desc"}>
              {"A celebratory creative marking a new beginning. An upturned bottle releases colourful ribbons against a soft teal gradient. Elegant script typography completes the festive feel."}
            </p>
            <a href={"/under-construction"}>
              {"View project"}
            </a>
          </div>
          {" "}
          <div className={"shot"}>
            <img src={"/images/jsw.jpg"} alt={"JSW INFRASTRUCTURE creative"} loading={"lazy"} />
          </div>
          {" "}
        </article>
        {" "}
      </section>
      <Footer />
      <Scripts names={["script","chrome"]} />
    </>
  );
}
