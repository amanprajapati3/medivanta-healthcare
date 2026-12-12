import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import FaqSection from "../component/section/faq/FaqSection";
import CtaBanner from "../component/common/CtaBanner";

export default function FaqPage() {
  const data = site.faq;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <FaqSection />
      <CtaBanner/>
    </>
  );
}
