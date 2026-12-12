import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import MissionVision from "../component/section/mission/Mission";
import CtaBanner from "../component/common/CtaBanner";

export default function MissionVisionPage() {
  const missionVisionData = site.missionVision;

  return (
    <>
      <Breadcrumb
        title={missionVisionData.breadcrumb.title}
        current={missionVisionData.breadcrumb.current}
        home="Home"
        bgImage={missionVisionData.breadcrumb.bgImage}
      />
      <MissionVision data={missionVisionData}/>
      <CtaBanner/>
    </>
  );
}
