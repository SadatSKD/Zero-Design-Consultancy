import WebflowInitializer from "@/components/WebflowInitializer";
import dbConnect from "@/lib/mongodb";
import { PageData } from "@/models/PageData";
import { SiteSettings } from "@/models/SiteSettings";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";

function toPlain(val: any): Record<string, string> {
  if (!val) return {};
  if (val instanceof Map) return Object.fromEntries(val);
  if (typeof val === "object" && !Array.isArray(val)) return val as Record<string, string>;
  return {};
}

export default async function Page() {
  await dbConnect();
  const pd = await PageData.findOne({ slug: "contact" }).lean();
  const texts = toPlain((pd as any)?.texts);
  const images = toPlain((pd as any)?.images);
  const settings = (await SiteSettings.findOne().lean() as any) || {};

  return (
    <>
      <WebflowInitializer pageId="6996bad9860b86a01dfbaf9e" />
      <div className="page-wrapper"><Header activePath="/contact" /><section className="about-page-title"><div className="w-layout-blockcontainer container w-container"><div className="about-page-title-row"><div className="about-page-title-left"><h2 data-w-id="61619fb7-798e-74b7-4391-af780bb9f0ea">{texts.title || "Connect With Us"}</h2><p data-w-id="697e22d2-350e-9b6e-3598-65039c4e6609" className="about-page-title-left-text">{texts.subtitle || "We’re here to answer your questions, discuss your ideas, or help you start your next architectural journey."}</p></div><div className="about-page-title-right"><img className="about-page-title-right-img" src={images.img1 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699888294a6193ea2f82191d_contact-img.avif"} alt="Modern angular building with geometric triangular windows illuminated with warm yellow light at dusk." sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 940px" data-w-id="0b8a0d50-92ad-958d-79c6-c22bb1757840" loading="lazy" srcSet={`${images.img1 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699888294a6193ea2f82191d_contact-img-p-500.avif"} 500w, ${images.img1 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699888294a6193ea2f82191d_contact-img.avif"} 1272w`} /></div></div></div></section><section className="contact-info"><div className="w-layout-blockcontainer container w-container"><div className="contact-info-row"><div className="contact-info-left"><div data-w-id="b9a8e13d-5764-64c8-7c23-72dece42e488" className="section-title-wrap"><div className="section-title-cirle" /><div className="section-title">Get to know us</div></div><h2 data-w-id="b9a8e13d-5764-64c8-7c23-72dece42e48c" className="about-section-title">{texts.contactTitle || "Contact us our offices around the world."}</h2></div><div className="contact-info-right"><div className="contact-info-right-item-wrap"><div data-w-id="16121083-332e-9d3d-96bd-852f80a1d6d9" className="contact-info-right-item"><div className="contact-info-right-item-title">{texts.office1Name || "Office 1"}</div><p className="contact-info-right-item-text">{texts.office1Address || "212 King Street West, 6th Floor, Toronto (Ontario)"}</p></div><div data-w-id="c4d7d78a-0851-f2bc-3397-fd27536dd771" className="contact-info-right-item _02"><a href={`tel:${texts.office1Phone || "+442079460958"}`} className="call-link-02">{texts.office1Phone || "+44 20 7946 0958"}</a><a href={`mailto:${texts.office1Email || "contact@optik.com"}`} className="call-link-02">{texts.office1Email || "contact@optik.com"}</a></div></div><div className="contact-info-right-item-wrap"><div data-w-id="15931a5e-82d5-21ce-332b-0373867f2b81" className="contact-info-right-item"><div className="contact-info-right-item-title">{texts.office2Name || "Office 2"}</div><p className="contact-info-right-item-text">{texts.office2Address || "212 King Street West, 6th Floor, Toronto (Ontario)"}</p></div><div data-w-id="fd2cea67-7ddf-8f75-a853-8d9524aa87f0" className="contact-info-right-item _02"><a href={`tel:${texts.office2Phone || "+442079460958"}`} className="call-link-02">{texts.office2Phone || "+44 20 7946 0958"}</a><a href={`mailto:${texts.office2Email || "contact@optik.com"}`} className="call-link-02">{texts.office2Email || "contact@optik.com"}</a></div></div></div></div></div></section><section className="contact"><img className="contact-img" src={images.img2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699930f3f3d8a2f9bb6f9406_house-is-designed-by-architect%20(1)%201.avif"} alt="Modern curved house with large glass walls, outdoor seating area, and a glass-walled swimming pool surrounded by lush trees at sunset." sizes="(max-width: 2880px) 100vw, 2880px" data-w-id="5abc768e-cb78-3d03-703a-8415e1ce3941" loading="lazy" srcSet={`${images.img2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699930f3f3d8a2f9bb6f9406_house-is-designed-by-architect%20(1)%201-p-500.avif"} 500w, ${images.img2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699930f3f3d8a2f9bb6f9406_house-is-designed-by-architect%20(1)%201-p-800.avif"} 800w, ${images.img2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699930f3f3d8a2f9bb6f9406_house-is-designed-by-architect%20(1)%201-p-1080.avif"} 1080w, ${images.img2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699930f3f3d8a2f9bb6f9406_house-is-designed-by-architect%20(1)%201-p-1600.avif"} 1600w, ${images.img2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699930f3f3d8a2f9bb6f9406_house-is-designed-by-architect%20(1)%201.avif"} 2880w`} /><div className="w-layout-blockcontainer container w-container"><div className="contact-row"><div className="contact-form-wrap"><div data-w-id="764ba7b2-c9a5-cc7d-687e-61c4f6881119" className="section-title-wrap"><div className="section-title-cirle" /><div className="section-title">Contact form</div></div><h2 data-w-id="b00160d0-6fd6-03c6-c1fc-05da78d91a5a" className="about-section-title _02">Send Us a Message</h2><div className="contanct-form w-form" style={{ marginTop: '2rem' }}>
  <div className="contanct-form-btn-wrap">
    <div className="message-btn-wrap">
      <a 
        href={`https://wa.me/${(settings.phoneNumber || "++87(123)09876").replace(/[^\d+]/g, '')}?text=Hello!%20I%20would%20like%20to%20book%20a%20consultation.`}
        target="_blank" 
        rel="noopener noreferrer"
        className="message w-button"
        style={{ display: "inline-block", textDecoration: "none", textAlign: "center", width: "auto", padding: "15px 30px" }}
      >
        Book a consultation via WhatsApp →
      </a>
    </div>
  </div>
</div></div></div></div></section><Footer /></div>
    </>
  );
}
