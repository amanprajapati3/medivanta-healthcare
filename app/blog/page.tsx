import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Blog from "../component/homesection/Blog";
import CtaBanner from "../component/common/CtaBanner";

export default function BlogPage() {
  const data = site.blog;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Blog layout="page" />
      <CtaBanner />
    </>
  );
}
