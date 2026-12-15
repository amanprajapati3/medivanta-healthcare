import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Choose from "../component/homesection/choose";
import CtaBanner from "../component/common/CtaBanner";
import Stats from "../component/homesection/Stats";

export default function ChoosePage() {
  const data = site.whyChooseUs;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Choose showButton={false} />
      <div className="mt-16">
        <Stats />
      </div>      
      <CtaBanner />
    </>
  );
}
