import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import ContactSection from "../component/section/contact/ContactSection";

export default function ContactPage() {
  const data = site.contact;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <ContactSection />
    </>
  );
}
