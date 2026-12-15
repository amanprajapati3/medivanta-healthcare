import siteData from "./site.json";

export type RawSiteData = typeof siteData;

export interface SectionProps<T = unknown> {
  data?: T;
  className?: string;
  contentClassName?: string;
  variant?: string;
  isEditable?: boolean;
  onUpdate?: (newData: Partial<T>) => void;
}

export type MedicalHeaderData =
  typeof siteData.MedicalIndustries.sections.Header.variants.MedicalHeader1;
export type MedicalFooterData =
  typeof siteData.MedicalIndustries.sections.Footer.variants.MedicalFooter1;
export type MedicalBannerData =
  typeof siteData.MedicalIndustries.sections.Banner.variants.MedicalBanner1;
export type MedicalStatsData =
  typeof siteData.MedicalIndustries.sections.Stats.variants.MedicalStats1;
export type MedicalAboutPageData =
  typeof siteData.MedicalIndustries.sections.AboutPage.variants.MedicalAboutPage1;
export type MedicalServiceData =
  typeof siteData.MedicalIndustries.sections.Service.variants.MedicalService1;
export type MedicalWhyChooseUsData =
  typeof siteData.MedicalIndustries.sections.WhyChooseUs.variants.MedicalWhyChooseUs1;
export type MedicalFacilitiesData =
  typeof siteData.MedicalIndustries.sections.Facilities.variants.MedicalFacilities1;
export type MedicalResearchData =
  typeof siteData.MedicalIndustries.sections.Research.variants.MedicalResearch1;
export type MedicalTeamData =
  typeof siteData.MedicalIndustries.sections.Team.variants.MedicalTeam1;
export type MedicalContactData =
  typeof siteData.MedicalIndustries.sections.Contact.variants.MedicalContact1;
export type MedicalFaqData =
  typeof siteData.MedicalIndustries.sections.Faq.variants.MedicalFaq1;
export type MedicalGalleryData =
  typeof siteData.MedicalIndustries.sections.Gallery.variants.MedicalGallery1;
export type MedicalTestimonialData =
  typeof siteData.MedicalIndustries.sections.Testimonial.variants.MedicalTestimonial1;
export type MedicalBlogData =
  typeof siteData.MedicalIndustries.sections.Blog.variants.MedicalBlog1;
export type MedicalCtaBannerData =
  typeof siteData.MedicalIndustries.sections.CtaBanner.variants.MedicalCtaBanner1;
export type MedicalMissionVisionData =
  typeof siteData.MedicalIndustries.sections.MissionVision.variants.MedicalMissionVision1;
export type MedicalEnquiryData = typeof sec.Enquiry.variants.MedicalEnquiry1;
export type MedicalCareerData = typeof sec.Career.variants.MedicalCareer1;
export type MedicalThankYouData = typeof sec.ThankYou.variants.MedicalThankYou1;
export type MedicalLegalData = typeof sec.Legal.variants.Privacy;
export type MedicalAppointmentData =
  typeof sec.Appointment.variants.MedicalAppointment1;

const sec = siteData.MedicalIndustries.sections;

export const site = {
  header: sec.Header.variants.MedicalHeader1,
  footer: sec.Footer.variants.MedicalFooter1,
  banner: sec.Banner.variants.MedicalBanner1,
  stats: sec.Stats.variants.MedicalStats1,
  aboutPage: sec.AboutPage.variants.MedicalAboutPage1,
  service: sec.Service.variants.MedicalService1,
  whyChooseUs: sec.WhyChooseUs.variants.MedicalWhyChooseUs1,
  facilities: sec.Facilities.variants.MedicalFacilities1,
  research: sec.Research.variants.MedicalResearch1,
  team: sec.Team.variants.MedicalTeam1,
  contact: sec.Contact.variants.MedicalContact1,
  faq: sec.Faq.variants.MedicalFaq1,
  gallery: sec.Gallery.variants.MedicalGallery1,
  testimonial: sec.Testimonial.variants.MedicalTestimonial1,
  blog: sec.Blog.variants.MedicalBlog1,
  ctaBanner: sec.CtaBanner.variants.MedicalCtaBanner1,
  missionVision: sec.MissionVision.variants.MedicalMissionVision1,
  enquiry: sec.Enquiry.variants.MedicalEnquiry1,
  career: sec.Career.variants.MedicalCareer1,
  thankYou: sec.ThankYou.variants.MedicalThankYou1,
  privacy: sec.Legal.variants.Privacy,
  terms: sec.Legal.variants.Terms,
  appointment: sec.Appointment.variants.MedicalAppointment1,
};

export default siteData;