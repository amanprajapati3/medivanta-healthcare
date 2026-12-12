import Banner from "../../homesection/Banner";
import Stats from "../../homesection/Stats";
import About from "../../homesection/About";
import Services from "../../homesection/Services";
import Choose from "../../homesection/choose";
import Facilities from "../../homesection/Facilities";
import Research from "../../homesection/Research";
import Testimonial from "../../homesection/Testimonial";
import Blog from "../../homesection/Blog";
import CtaBanner from "../../common/CtaBanner";

export default function HomeSection() {
  return (
    <>
      <Banner />
      <Stats />
      <About />
      <Services />
      <Choose />
      <Facilities />
      <Research />
      <Testimonial />
      <Blog />
      <CtaBanner />
    </>
  );
}
