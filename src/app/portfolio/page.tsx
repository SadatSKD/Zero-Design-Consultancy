import WebflowInitializer from "@/components/WebflowInitializer";
import dbConnect from "@/lib/mongodb";
import { Portfolio } from "@/models/Portfolio";
import { SiteSettings } from "@/models/SiteSettings";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { PageData } from "@/models/PageData";

export const dynamic = "force-dynamic";

function toPlain(val: any): Record<string, string> {
  if (!val) return {};
  if (val instanceof Map) return Object.fromEntries(val);
  if (typeof val === "object" && !Array.isArray(val)) return val as Record<string, string>;
  return {};
}

export default async function Page() {
  await dbConnect();
  
  // Fetch all portfolios
  const items = await Portfolio.find().lean();
  const allProjects = items.map((item: any) => ({
    title: item.title,
    location: item.location,
    imageUrl: item.imageUrl,
    slug: item.slug
  }));

  const settings = (await SiteSettings.findOne().lean() as any) || {};
  const pd = await PageData.findOne({ slug: "portfolio" }).lean();
  const texts = toPlain((pd as any)?.texts);

  return (
    <>
      <WebflowInitializer pageId="6996b81d93dcd81a73cfdc59" />
      <div className="page-wrapper">
        <Header activePath="/portfolio" />
        
        <section className="about-page-title" style={{ paddingBottom: '0' }}>
          <div className="w-layout-blockcontainer container w-container">
            <div className="about-page-title-row" style={{ justifyContent: 'center', textAlign: 'center' }}>
              <div className="about-page-title-left" style={{ width: '100%', alignItems: 'center' }}>
                <h2 className="about-section-title">{texts.title || "All Projects"}</h2>
                <p className="about-page-title-left-text">{texts.subtitle || "Explore our complete collection of architectural masterpieces."}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="portfolio" style={{ paddingTop: '50px', paddingBottom: '100px' }}>
          <div className="w-layout-blockcontainer container w-container">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
              {allProjects.map((item, index) => (
                <div key={index} className="portfolio-collection-list-wrapper w-dyn-list" style={{ width: '100%' }}>
                  <div className="portfolio-collection w-dyn-item">
                    <div className="portfolio-collection-wrap" style={{ height: '100%' }}>
                      <div className="portfolio-collection-img-wrap" style={{ height: '350px' }}>
                        <img 
                          loading="lazy" 
                          src={item.imageUrl} 
                          alt={item.title} 
                          className="portfolio-collection-img"
                          style={{ objectFit: 'cover', width: '100%', height: '100%' }}
                        />
                        <div className="portfolio-collection-img-overlay">
                          <div className="portfolio-collection-location-wrap">
                            <img loading="lazy" src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69945037d0cba671ab1c3ea1_location.svg" alt="location" />
                            <div className="portfolio-collection-location">{item.location}</div>
                          </div>
                        </div>
                      </div>
                      <div className="portfolio-collection-text-wrap" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1 }}>
                        <div className="portfolio-collection-text" style={{ marginBottom: '20px' }}>{item.title}</div>
                        <a href={`/portfolio/${item.slug}`} className="abou-left-btn-wrap w-inline-block">
                          <div className="abou-left-btn-text">See Full Project</div>
                          <img src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69944edb75b9e00fcbef6899_arrow-3.svg" loading="lazy" alt="arrow-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cta">
          <div className="w-layout-blockcontainer container w-container">
            <div className="cta-row">
              <h2 className="cta-title">Let’s Build Something Extraordinary</h2>
              <div className="theme-button-wrap">
                <a href="/contact" className="btn-link-wrap color-white w-inline-block">
                  <div className="btn-text-wrap-02">
                    <div className="btn-text-box">
                      <div className="button-text color">Book a Consultation</div>
                      <div className="button-text color">Book a Consultation</div>
                    </div>
                    <div className="btn-text-box _02">
                      <img loading="lazy" src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6998826d2628d84392340359_btn-arrow.svg" alt="btn-arrow" className="arrow" />
                      <img loading="lazy" src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6998826d2628d84392340359_btn-arrow.svg" alt="btn-arrow" className="arrow" />
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
          <div className="cta-overlay" />
        </section>

        <Footer />
      </div>
    </>
  );
}
