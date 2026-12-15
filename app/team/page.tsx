import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Team from "../component/section/team/Team";
import CtaBanner from "../component/common/CtaBanner";

export default function TeamPage() {
  const data = site.team;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Team />
      
      <CtaBanner/>
    </>
  );
}
