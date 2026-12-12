import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Services from "../component/homesection/Services";
import CtaBanner from "../component/common/CtaBanner";

export default function ServicePage() {
  const data = site.service;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Services layout="page" />
      <CtaBanner />
    </>
  );
}
