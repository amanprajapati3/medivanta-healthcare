import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Facilities from "../component/homesection/Facilities";
import CtaBanner from "../component/common/CtaBanner";

export default function FacilitiesPage() {
  const data = site.facilities;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Facilities layout="page" />
      <CtaBanner />
    </>
  );
}
