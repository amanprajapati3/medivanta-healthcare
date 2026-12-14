import { site } from "@/data";
import ThankYou from "../component/section/thankyou/Thankyou";

export default function ThankYouPage() {
  const data = site.thankYou;

  return (
    <>
      <ThankYou data={data} />
    </>
  );
}
