import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Legal from "../component/section/legal/Legal";

export default function PrivacyPolicyPage() {
  const data = site.privacy;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Legal data={data} />
    </>
  );
}
