import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Scripts from "@/components/Scripts";

export const metadata = { title: "Our Work | Botree" };

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Antonio:wght@700&family=Raleway:wght@400;500;700&display=swap"} precedence="default" />
      <link rel="stylesheet" href={"/css/services.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/chrome.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/brand.css"} precedence="default" />
      <link rel="stylesheet" href={"/css/work.css"} precedence="default" />
      <Navbar current="work" />
      <main className={"work"}>
        {" "}
        <h1>
          {"Case files"}
        </h1>
        {" "}
        <ul className={"folders"}>
          {" "}
          <li className={"folder"}>
            <h2>
              {"STIHL"}
            </h2>
            <div>
              <a href={"/work-stihl"}>
                <img src={"/images/work/stihl.jpg"} alt={"STIHL case study"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"JSW Infrastructure"}
            </h2>
            <div>
              <a href={"/work-detail?project=jsw"}>
                <img src={"/images/work/jsw.jpg"} alt={"JSW Infrastructure"} width={"432"} height={"370"} loading={"lazy"} />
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
                <img src={"/images/work/keuco.jpg"} alt={"Keuco"} width={"432"} height={"370"} loading={"lazy"} />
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
                <img src={"/images/work/rcity.jpg"} alt={"R City Mall & R Mall"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Metro Junction Mall"}
            </h2>
            <div>
              <a href={"/work-detail?project=metro-mall"}>
                <img src={"/images/work/metro.jpg"} alt={"Metro Junction Mall"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"The Great Escape Water Park"}
            </h2>
            <div>
              <a href={"/work-detail?project=greate-escape"}>
                <img src={"/images/work/greateescape.jpg"} alt={"The Great Escape Water Park"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"AquaTech"}
            </h2>
            <div>
              <a href={"/work-detail?project=aqua-tech"}>
                <img src={"/images/work/aquatech.jpg"} alt={"AquaTech"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Artoreal"}
            </h2>
            <div>
              <a href={"/work-detail?project=artoreal"}>
                <img src={"/images/work/artoreal.jpg"} alt={"Artoreal"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Atishay"}
            </h2>
            <div>
              <a href={"/work-detail?project=atishay"}>
                <img src={"/images/work/atishay.jpg"} alt={"Atishay"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Bajaj Finserv"}
            </h2>
            <div>
              <a href={"/work-detail?project=bajaj-finserv"}>
                <img src={"/images/work/bajajfinserv.jpg"} alt={"Bajaj Finserv"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Bakeway"}
            </h2>
            <div>
              <a href={"/work-detail?project=bakeway"}>
                <img src={"/images/work/bakeway.jpg"} alt={"Bakeway"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Big FM"}
            </h2>
            <div>
              <a href={"/work-detail?project=big-fm"}>
                <img src={"/images/work/bigfm.jpg"} alt={"Big FM"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"BlazeX"}
            </h2>
            <div>
              <a href={"/work-detail?project=blazex"}>
                <img src={"/images/work/logos.jpg"} alt={"BlazeX"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Brainwonders"}
            </h2>
            <div>
              <a href={"/work-detail?project=brainwonders"}>
                <img src={"/images/work/brainwonders.jpg"} alt={"Brainwonders"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"BRBPL"}
            </h2>
            <div>
              <a href={"/work-detail?project=brbpl"}>
                <img src={"/images/work/brbpl.jpg"} alt={"BRBPL"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Casaviva"}
            </h2>
            <div>
              <a href={"/work-detail?project=casa-viva"}>
                <img src={"/images/work/casaviva.jpg"} alt={"Casaviva"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Center One Mall"}
            </h2>
            <div>
              <a href={"/work-detail?project=center-one-mall"}>
                <img src={"/images/work/centeronemall.jpg"} alt={"Center One Mall"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Churn Gelato"}
            </h2>
            <div>
              <a href={"/work-detail?project=churn-gelato"}>
                <img src={"/images/work/churngelato.jpg"} alt={"Churn Gelato"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Cresent"}
            </h2>
            <div>
              <a href={"/work-detail?project=cresent"}>
                <img src={"/images/work/cresent.jpg"} alt={"Cresent"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Crosswalk"}
            </h2>
            <div>
              <a href={"/work-detail?project=crosswalk"}>
                <img src={"/images/work/crosswalk.jpg"} alt={"Crosswalk"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"D2"}
            </h2>
            <div>
              <a href={"/work-detail?project=d2"}>
                <img src={"/images/work/d2.jpg"} alt={"D2"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Dreamz Goa"}
            </h2>
            <div>
              <a href={"/work-detail?project=dreamz-goa"}>
                <img src={"/images/work/dreamzgoa.jpg"} alt={"Dreamz Goa"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Ekta World"}
            </h2>
            <div>
              <a href={"/work-detail?project=ekta-world"}>
                <img src={"/images/work/ektaworld.jpg"} alt={"Ekta World"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Elpro City Mall"}
            </h2>
            <div>
              <a href={"/work-detail?project=elpro-city-mall"}>
                <img src={"/images/work/elprocitymall.jpg"} alt={"Elpro City Mall"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Four Point"}
            </h2>
            <div>
              <a href={"/work-detail?project=four-point"}>
                <img src={"/images/work/fourpoint.jpg"} alt={"Four Point"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Goel Ganga"}
            </h2>
            <div>
              <a href={"/work-detail?project=goel-ganga"}>
                <img src={"/images/work/goelganga.jpg"} alt={"Goel Ganga"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Hilton"}
            </h2>
            <div>
              <a href={"/work-detail?project=hilton"}>
                <img src={"/images/work/hilton.jpg"} alt={"Hilton"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Infiiloom"}
            </h2>
            <div>
              <a href={"/work-detail?project=infiiloom"}>
                <img src={"/images/work/infiiloom.jpg"} alt={"Infiiloom"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"JBJ"}
            </h2>
            <div>
              <a href={"/work-detail?project=jbj"}>
                <img src={"/images/work/jbj.jpg"} alt={"JBJ"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Kekarao"}
            </h2>
            <div>
              <a href={"/work-detail?project=kekarao"}>
                <img src={"/images/work/kekarao.jpg"} alt={"Kekarao"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Kothari"}
            </h2>
            <div>
              <a href={"/work-detail?project=kothari"}>
                <img src={"/images/work/kothari.jpg"} alt={"Kothari"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Kumar Properties"}
            </h2>
            <div>
              <a href={"/work-detail?project=kumar-properties"}>
                <img src={"/images/work/kumarproperties.jpg"} alt={"Kumar Properties"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Lokmanya"}
            </h2>
            <div>
              <a href={"/work-detail?project=lokmanya"}>
                <img src={"/images/work/lokmanya.jpg"} alt={"Lokmanya"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Mahavir Pride"}
            </h2>
            <div>
              <a href={"/work-detail?project=mahaavir-pride"}>
                <img src={"/images/work/mhavirpride.jpg"} alt={"Mahavir Pride"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Marina Mall"}
            </h2>
            <div>
              <a href={"/work-detail?project=marina-mall"}>
                <img src={"/images/work/marinamall.jpg"} alt={"Marina Mall"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Mehta Legend"}
            </h2>
            <div>
              <a href={"/work-detail?project=mehta-legend"}>
                <img src={"/images/work/mehtalegend.jpg"} alt={"Mehta Legend"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Mirae Asset"}
            </h2>
            <div>
              <a href={"/work-detail?project=mirae-asset"}>
                <img src={"/images/work/miraeasset.jpg"} alt={"Mirae Asset"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Morya Group"}
            </h2>
            <div>
              <a href={"/work-detail?project=morya-group"}>
                <img src={"/images/work/moryagroup.jpg"} alt={"Morya Group"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Nexby"}
            </h2>
            <div>
              <a href={"/work-detail?project=nexby"}>
                <img src={"/images/work/nexby.jpg"} alt={"Nexby"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Occura"}
            </h2>
            <div>
              <a href={"/work-detail?project=occura"}>
                <img src={"/images/work/occura.jpg"} alt={"Occura"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Panvelkar"}
            </h2>
            <div>
              <a href={"/work-detail?project=panvelkar"}>
                <img src={"/images/work/panvelkar.jpg"} alt={"Panvelkar"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Promiance"}
            </h2>
            <div>
              <a href={"/work-detail?project=prominance"}>
                <img src={"/images/work/promiance.jpg"} alt={"Promiance"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Pune Trends"}
            </h2>
            <div>
              <a href={"/work-detail?project=pune-trends"}>
                <img src={"/images/work/punetrends.jpg"} alt={"Pune Trends"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Repos Energy"}
            </h2>
            <div>
              <a href={"/work-detail?project=repos-energy"}>
                <img src={"/images/work/reposenergy.jpg"} alt={"Repos Energy"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Runwal"}
            </h2>
            <div>
              <a href={"/work-detail?project=runwal"}>
                <img src={"/images/work/runwal.jpg"} alt={"Runwal"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Seawoods Mall"}
            </h2>
            <div>
              <a href={"/work-detail?project=seawoods-mall"}>
                <img src={"/images/work/seawoodsmall.jpg"} alt={"Seawoods Mall"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Shapoorji Pallonji"}
            </h2>
            <div>
              <a href={"/work-detail?project=shapoorji-pallonji"}>
                <img src={"/images/work/shapoorjipallonji.jpg"} alt={"Shapoorji Pallonji"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Tata"}
            </h2>
            <div>
              <a href={"/work-detail?project=tata"}>
                <img src={"/images/work/tata.jpg"} alt={"Tata"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Techo Electra"}
            </h2>
            <div>
              <a href={"/work-detail?project=techo-electra"}>
                <img src={"/images/work/techoelectra.jpg"} alt={"Techo Electra"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"The Westin"}
            </h2>
            <div>
              <a href={"/work-detail?project=the-westin"}>
                <img src={"/images/work/thewestin.jpg"} alt={"The Westin"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Total Sports"}
            </h2>
            <div>
              <a href={"/work-detail?project=total-sports"}>
                <img src={"/images/work/totalsports.jpg"} alt={"Total Sports"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Trinity Motors"}
            </h2>
            <div>
              <a href={"/work-detail?project=trinity-motors"}>
                <img src={"/images/work/trinitymotors.jpg"} alt={"Trinity Motors"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"TRU Meadows"}
            </h2>
            <div>
              <a href={"/work-detail?project=tru-meadows"}>
                <img src={"/images/work/trumeadows.jpg"} alt={"TRU Meadows"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"VG Parekh"}
            </h2>
            <div>
              <a href={"/work-detail?project=vg-parekh"}>
                <img src={"/images/work/vg-parekh.jpg"} alt={"VG Parekh"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Westend Mall"}
            </h2>
            <div>
              <a href={"/work-detail?project=westend-mall"}>
                <img src={"/images/work/westendmall.jpg"} alt={"Westend Mall"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
          <li className={"folder"}>
            <h2>
              {"Zingeria"}
            </h2>
            <div>
              <a href={"/work-detail?project=zingeriya"}>
                <img src={"/images/work/zingeria.jpg"} alt={"Zingeria"} width={"432"} height={"370"} loading={"lazy"} />
              </a>
            </div>
          </li>
          {" "}
        </ul>
        {" "}
      </main>
      <Footer remoteImages />
      <Scripts names={["chrome"]} />
    </>
  );
}
