import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Enquiry from "../component/section/enquiry/Enquiry";
import CtaBanner from "../component/common/CtaBanner";

export default function EnquiryPage() {
  const data = site.enquiry;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Enquiry data={data} />
      <CtaBanner/>
    </>
  );
}
