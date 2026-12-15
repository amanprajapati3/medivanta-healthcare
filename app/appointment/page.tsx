import { site } from "@/data";
import Breadcrumb from "../component/common/Breadcrumb";
import Appointment from "../component/section/appointment/Appointment";
import CtaBanner from "../component/common/CtaBanner";

export default function AppointmentPage() {
  const data = site.appointment;

  return (
    <>
      <Breadcrumb
        title={data.breadcrumb.title}
        current={data.breadcrumb.current}
        home="Home"
        bgImage={data.breadcrumb.bgImage}
      />
      <Appointment data={data} />
      <CtaBanner />
    </>
  );
}
