import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Research from "../component/homesection/Research";
import ResearchPageContent from "../component/section/research/ResearchPageContent";

export default function ResearchPage() {
  const data = site.research.pageContent;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Research showButton={false} />
      <ResearchPageContent />
    </>
  );
}
