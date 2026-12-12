import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import GallerySection from "../component/section/gallery/GallerySection";
import CtaBanner from "../component/common/CtaBanner";

export default function GalleryPage() {
  const data = site.gallery;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <GallerySection />
      <CtaBanner/>
    </>
  );
}
