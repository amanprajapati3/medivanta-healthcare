import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Testimonial from "../component/homesection/Testimonial";
import CtaBanner from "../component/common/CtaBanner";

export default function TestimonialPage() {
  const data = site.testimonial;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Testimonial layout="page" />
      <CtaBanner />
    </>
  );
}
