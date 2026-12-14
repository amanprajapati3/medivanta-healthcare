import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Career from "../component/section/career/Career";

export default function CareerPage() {
  const data = site.career;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Career data={data} />
    </>
  );
}
