import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import About from "../component/homesection/About";
import CtaBanner from "../component/common/CtaBanner";
import Stats from "../component/homesection/Stats";
import Choose from "../component/homesection/choose";
import Team from "../component/section/team/Team";

export default function AboutUsPage() {
  const data = site.aboutPage;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <About showButton={false} />
      <div className="mt-16">
        <Stats />
      </div>
      <Choose showButton={false}/>
      <Team/>
      <CtaBanner />
    </>
  );
}
