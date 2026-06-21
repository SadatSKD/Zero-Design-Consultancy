import WebflowInitializer from "@/components/WebflowInitializer";
import dbConnect from "@/lib/mongodb";
import { PageData } from "@/models/PageData";
import { TeamMember } from "@/models/TeamMember";
import { SiteSettings } from "@/models/SiteSettings";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const dynamic = "force-dynamic";

// Mongoose Maps with .lean() may return as Map instances — convert to plain object
function toPlain(val: any): Record<string, string> {
  if (!val) return {};
  if (val instanceof Map) return Object.fromEntries(val);
  if (typeof val === "object" && !Array.isArray(val)) return val as Record<string, string>;
  return {};
}

export default async function Page() {
  await dbConnect();
  const pd = await PageData.findOne({ slug: "about" }).lean();
  const texts = toPlain((pd as any)?.texts);
  const images = toPlain((pd as any)?.images);
  const teamMembers = await TeamMember.find().sort({ createdAt: 1 }).lean();
  const settings = ((await SiteSettings.findOne().lean()) as any) || {};

  return (
    <>
      <WebflowInitializer pageId="6996b81d93dcd81a73cfdc59" />
      <div className="page-wrapper">
        <Header activePath="/about" />

        {/* ── Hero / Title ─────────────────────────────── */}
        <section className="about-page-title">
          <div className="w-layout-blockcontainer container w-container">
            <div className="about-page-title-row">
              <div className="about-page-title-left">
                <h2 data-w-id="61619fb7-798e-74b7-4391-af780bb9f0ea">
                  {texts.title || "About Our Firm"}
                </h2>
                <p
                  data-w-id="697e22d2-350e-9b6e-3598-65039c4e6609"
                  className="about-page-title-left-text"
                >
                  {texts.subtitle ||
                    "A passionate team of architects and designers dedicated to crafting impactful spaces through creativity, collaboration."}
                </p>
                <div
                  data-w-id="5fab707e-22bf-203c-7453-ff71b9f6d1e7"
                  className="about-page-title-left-btn"
                >
                  <div
                    data-w-id="f14c5ce3-9136-863a-1f60-57b0c48f31c7"
                    className="theme-button-wrap"
                  >
                    <a href="/contact" className="btn-link-wrap color w-inline-block">
                      <div className="btn-text-wrap-02">
                        <div className="btn-text-box">
                          <div className="button-text">Explore Our Work</div>
                          <div className="button-text">Explore Our Work</div>
                        </div>
                        <div className="btn-text-box _02">
                          <img
                            loading="lazy"
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6993e87e5c9fb7ab98b7c969_bd1755aabd74c7ab98fc97a5e4c63769_arrow.svg"
                            alt="arrow"
                            className="arrow"
                          />
                          <img
                            loading="lazy"
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6993e87e5c9fb7ab98b7c969_bd1755aabd74c7ab98fc97a5e4c63769_arrow.svg"
                            alt="arrow"
                            className="arrow"
                          />
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
              <div className="about-page-title-right">
                <img
                  src={
                    images.img1 ||
                    "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996b9f232fb8cdb13e5af07_About-Page-Title-img.avif"
                  }
                  loading="lazy"
                  data-w-id="0b8a0d50-92ad-958d-79c6-c22bb1757840"
                  alt="Futuristic modern building with angular glass and metal architecture under a bright sky with the sun shining."
                  className="about-page-title-right-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Philosophy / About Two ───────────────────── */}
        <section className="about-two">
          <div className="w-layout-blockcontainer container w-container">
            <div className="about-two-row">
              <div className="about-two-left">
                <div
                  data-w-id="b9a8e13d-5764-64c8-7c23-72dece42e488"
                  className="section-title-wrap"
                >
                  <div className="section-title-cirle" />
                  <div className="section-title">
                    {texts.philosophyTitle || "Our Philosophy"}
                  </div>
                </div>
                <h2
                  data-w-id="b9a8e13d-5764-64c8-7c23-72dece42e48c"
                  className="about-section-title"
                >
                  {texts.philosophyHeading || "Design with Purpose, Build with Integrity"}
                </h2>
                <p
                  data-w-id="b9a8e13d-5764-64c8-7c23-72dece42e48e"
                  className="abou-left-text _02"
                >
                  {texts.philosophyText1 ||
                    "At Optik, we believe architecture should improve lives, respect the environment, and tell a story. Every line we draw reflects purpose, creativity, and care. Our mission is to deliver spaces that endure aesthetically, functionally, and emotionally"}
                </p>
                <div
                  data-w-id="9b76a00d-676f-fa37-eebe-dda22aa7a2cd"
                  className="counter-wrap _02"
                >
                  <div className="counter-item">
                    <div className="counter-item-text">
                      {texts.expYears || "17"}
                    </div>
                    <p className="counter-text">
                      {texts.expYearsLabel || "Years of experience"}
                    </p>
                  </div>
                  <div className="counter-item">
                    <div className="counter-item-text">
                      {texts.expMembers || "67+"}
                    </div>
                    <p className="counter-text">
                      {texts.expMembersLabel || "Expert members"}
                    </p>
                  </div>
                  <div className="counter-item">
                    <div className="counter-item-text">
                      {texts.expClients || "1M+"}
                    </div>
                    <p className="counter-text _02">
                      {texts.expClientsLabel || "Fully satisfied clients"}
                    </p>
                  </div>
                </div>
              </div>

              <div
                data-w-id="022c8aee-ff43-945d-c6fb-c7389320a0eb"
                className="about-two-center"
              >
                <img
                  src={
                    images.img2 ||
                    "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996bd5991cf307d0ba0218a_About-Two-Center.avif"
                  }
                  loading="lazy"
                  sizes="(max-width: 767px) 100vw, (max-width: 991px) 728px, 832px"
                  srcSet={`${
                    images.img2 ||
                    "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996bd5991cf307d0ba0218a_About-Two-Center-p-500.avif"
                  } 500w, ${
                    images.img2 ||
                    "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996bd5991cf307d0ba0218a_About-Two-Center.avif"
                  } 832w`}
                  alt="Modern building facade with angular geometric panels and a patterned window section under a clear blue sky."
                  className="about-two-center-img"
                />
              </div>

              <div
                data-w-id="78174e2d-6852-0ea3-4329-66fe360fa50b"
                className="about-two-right"
              >
                <img
                  src={
                    images.img3 ||
                    "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996be647742e88d54222596_About-Two-Right-img.avif"
                  }
                  loading="lazy"
                  alt="Close-up of modern building's curved glass facade reflecting a clear blue sky."
                  className="about-two-right-img"
                />
                <p className="about-two-right-text">
                  {texts.philosophyText2 ||
                    "Our mission is to create purposeful, innovative, and enduring spaces through a process that values collaboration, creativity, and sustainability. Every line we draw and every space we craft reflects our commitment to human-centered design, technical precision, and timeless aesthetic values."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Values ───────────────────────────────────── */}
        <section className="values">
          <div className="w-layout-blockcontainer container w-container">
            <div className="values-row">
              <div className="values-title">
                <div className="values-title-top">
                  <h3
                    data-w-id="f252a9a8-fbd6-92dd-714e-78d85bc6e563"
                    className="values-section-title"
                  >
                    {texts.valuesSectionLabel1 || "Built on"}
                  </h3>
                </div>
                <div
                  data-w-id="f252a9a8-fbd6-92dd-714e-78d85bc6e565"
                  className="values-title-box"
                >
                  <div className="section-title-wrap">
                    <div className="section-title-cirle" />
                    <div className="section-title">
                      {texts.valuesSectionLabel2 || "What Sets Us Apart"}
                    </div>
                  </div>
                  <h3 className="values-section-title">
                    {texts.valuesSectionLabel3 || "Values, Defined"}
                  </h3>
                </div>
                <div className="portfolio-title-box _03">
                  <h3
                    data-w-id="f252a9a8-fbd6-92dd-714e-78d85bc6e56d"
                    className="portfolio-section-title _02"
                  >
                    {texts.valuesSectionLabel4 || "by Excellence"}
                  </h3>
                </div>
              </div>

              <div className="values-item-wrap">
                {/* Value 1 — text card */}
                <div
                  data-w-id="4949a420-8eef-e8d7-707c-10cba99e1964"
                  className="values-item"
                >
                  <div className="values-item-title">
                    {texts.value1Title || "Human Centered Design"}
                  </div>
                  <p className="values-item-text">
                    {texts.value1Text ||
                      "We believe great architecture starts with understanding how people live, work, and interact. Our designs enhance comfort, usability"}
                  </p>
                  <div className="values-item-overlay" />
                </div>

                {/* Value 2 — image card (Sustainability) */}
                <div
                  data-w-id="db388de4-4b99-ccfb-eb11-a09c5cb36c55"
                  className="values-item-02 margin"
                >
                  <img
                    src={
                      images.img4 ||
                      "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996d5ff4cb8277e678f9a35_Values-Item-img.avif"
                    }
                    loading="lazy"
                    alt="Values-Item-img"
                    className="values-item-img"
                  />
                  <div className="values-item-02-title-wrap">
                    <div className="values-item-02-title">
                      {texts.value2Title || "Sustainability Driven Approach"}
                    </div>
                  </div>
                </div>

                {/* Value 3 — image card (Collaboration) */}
                <div
                  data-w-id="e60d3175-9783-4df9-4af3-c7b2f92f0f58"
                  className="values-item-02"
                >
                  <img
                    src={
                      images.img5 ||
                      "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996dafbc198a20ec8b07c18_Values-Item-img-2.avif"
                    }
                    loading="lazy"
                    alt="Four professionals collaborating in a modern office."
                    className="values-item-img"
                  />
                  <div className="values-item-02-title-wrap">
                    <div className="values-item-02-title">
                      {texts.value3Title || "Collaborative Process"}
                    </div>
                  </div>
                </div>

                {/* Value 4 — image card (Excellence) */}
                <div
                  data-w-id="eb1b0134-ee22-4bc2-3c6e-8ccc4a75a857"
                  className="values-item-02 margin"
                >
                  <img
                    src={
                      images.img6 ||
                      "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996db318a2817464bf15622_Values-Item-img-3.avif"
                    }
                    loading="lazy"
                    alt="Gold star-shaped trophy with a smaller star on a black base."
                    className="values-item-img"
                  />
                  <div className="values-item-02-title-wrap">
                    <div className="values-item-02-title">
                      {texts.value4Title || "Award-Winning Excellence"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile slider for values */}
              <div
                data-delay={4000}
                data-animation="slide"
                className="slider-2 w-slider"
                data-autoplay="true"
                data-easing="ease"
                data-hide-arrows="false"
                data-disable-swipe="false"
                data-autoplay-limit={0}
                data-nav-spacing={3}
                data-duration={500}
                data-infinite="true"
              >
                <div className="mask-2 w-slider-mask">
                  <div className="slide-2 w-slide">
                    <div data-w-id="0ac9eefe-45df-6be3-f88f-93cca639aa41" className="values-item-02 margin">
                      <img src={images.img4 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996d5ff4cb8277e678f9a35_Values-Item-img.avif"} loading="lazy" alt="Values-Item-img" className="values-item-img" />
                      <div className="values-item-02-title-wrap">
                        <div className="values-item-02-title">{texts.value2Title || "Sustainability Driven Approach"}</div>
                      </div>
                    </div>
                  </div>
                  <div className="slide-2 w-slide">
                    <div data-w-id="cd29c49f-0ac6-9242-9e48-633877ccf579" className="values-item-02">
                      <img src={images.img5 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996dafbc198a20ec8b07c18_Values-Item-img-2.avif"} loading="lazy" alt="Four professionals collaborating in a modern office." className="values-item-img" />
                      <div className="values-item-02-title-wrap">
                        <div className="values-item-02-title">{texts.value3Title || "Collaborative Process"}</div>
                      </div>
                    </div>
                  </div>
                  <div className="slide-2 w-slide">
                    <div data-w-id="9e77c9f9-cb32-e567-345e-40cbaf753fb5" className="values-item-02 margin">
                      <img src={images.img6 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996db318a2817464bf15622_Values-Item-img-3.avif"} loading="lazy" alt="Gold star-shaped trophy." className="values-item-img" />
                      <div className="values-item-02-title-wrap">
                        <div className="values-item-02-title">{texts.value4Title || "Award-Winning Excellence"}</div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="left-arrow w-slider-arrow-left">
                  <img src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6992fa22f7a8c20d7afd8f53_91308dd43895af1d1bf6619ca98ee561_arrow-02.svg" loading="lazy" alt="arrow-02" />
                </div>
                <div className="right-arrow w-slider-arrow-right">
                  <img src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/699687507bb45128560b96fc_testi-arrow-02.svg" loading="lazy" alt="testi-arrow-02" />
                </div>
                <div className="slide-nav-2 w-slider-nav w-round w-num" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Team ─────────────────────────────────────── */}
        <section className="team">
          <div className="w-layout-blockcontainer container w-container">

            {/* Team section heading */}
            <div style={{ marginBottom: "50px" }}>
              <div className="section-title-wrap" style={{ marginBottom: "16px" }}>
                <div className="section-title-cirle" />
                <div className="section-title">
                  {texts.teamSectionLabel || "Our People"}
                </div>
              </div>
              <h2 className="about-section-title" style={{ maxWidth: "480px" }}>
                {texts.teamSectionHeading || "Meet Our Team"}
              </h2>
            </div>

            <div className="team-row">
              {/* Desktop: first member in its own wrapper */}
              {teamMembers.length > 0 && (
                <div className="team-collection-list-wrapper w-dyn-list">
                  <div role="list" className="team-collection-list w-dyn-items">
                    <div role="listitem" className="team-collection w-dyn-item">
                      <div
                        data-w-id="3ea37ceb-81ef-9ec9-8466-9fec8917a299"
                        className="team-collection-wrap"
                      >
                        <div className="team-collection-img-wrap" style={{ overflow: "hidden", height: "380px", borderRadius: "12px" }}>
                          <img
                            src={(teamMembers[0] as any).imageUrl}
                            loading="lazy"
                            alt={(teamMembers[0] as any).name}
                            className="team-collection-img"
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                          />
                        </div>
                        <div className="team-collection-text-wrap">
                          <div className="team-collection-name-wrap">
                            <span className="team-collection-name">
                              {(teamMembers[0] as any).name}
                            </span>
                          </div>
                          <p className="team-collection-tag">
                            {(teamMembers[0] as any).role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Desktop: remaining members in a second wrapper */}
              {teamMembers.length > 1 && (
                <div className="team-collection-list-wrapper w-dyn-list">
                  <div role="list" className="team-collection-list _02 w-dyn-items">
                    {teamMembers.slice(1).map((member: any) => (
                      <div key={member._id.toString()} role="listitem" className="team-collection w-dyn-item">
                        <div
                          data-w-id="f78b76d3-0f80-8f85-533b-32caa4445bde"
                          className="team-collection-wrap"
                        >
                          <div className="team-collection-img-wrap" style={{ overflow: "hidden", height: "280px", borderRadius: "12px" }}>
                            <img
                              src={member.imageUrl}
                              loading="lazy"
                              alt={member.name}
                              className="team-collection-img"
                              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                            />
                          </div>
                          <div className="team-collection-text-wrap">
                            <div className="team-collection-name-wrap">
                              <span className="team-collection-name">{member.name}</span>
                            </div>
                            <p className="team-collection-tag">{member.role}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Show placeholder if no team members added yet */}
              {teamMembers.length === 0 && (
                <p style={{ color: "#6b7280", textAlign: "center", padding: "40px 0" }}>
                  No team members added yet. Add them in the admin panel.
                </p>
              )}
            </div>

            {/* Mobile slider for team */}
            {teamMembers.length > 1 && (
              <div
                data-delay={4000}
                data-animation="slide"
                className="slider-2 w-slider"
                data-autoplay="true"
                data-easing="ease"
                data-hide-arrows="false"
                data-disable-swipe="false"
                data-autoplay-limit={0}
                data-nav-spacing={3}
                data-duration={500}
                data-infinite="true"
              >
                <div className="mask-2 w-slider-mask">
                  {teamMembers.slice(1).map((member: any) => (
                    <div key={`slider-${member._id.toString()}`} className="slide-2 w-slide">
                      <div className="team-collection-list-wrapper w-dyn-list">
                        <div role="list" className="team-collection-list _02 w-dyn-items">
                          <div role="listitem" className="team-collection w-dyn-item">
                            <div className="team-collection-wrap">
                              <div className="team-collection-img-wrap" style={{ overflow: "hidden", height: "280px", borderRadius: "12px" }}>
                                <img
                                  src={member.imageUrl}
                                  loading="lazy"
                                  alt={member.name}
                                  className="team-collection-img"
                                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                                />
                              </div>
                              <div className="team-collection-text-wrap">
                                <div className="team-collection-name-wrap">
                                  <span className="team-collection-name">{member.name}</span>
                                </div>
                                <p className="team-collection-tag">{member.role}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="left-arrow w-slider-arrow-left">
                  <img src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6992fa22f7a8c20d7afd8f53_91308dd43895af1d1bf6619ca98ee561_arrow-02.svg" loading="lazy" alt="arrow-02" />
                </div>
                <div className="right-arrow w-slider-arrow-right">
                  <img src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/699687507bb45128560b96fc_testi-arrow-02.svg" loading="lazy" alt="testi-arrow-02" />
                </div>
                <div className="slide-nav-2 w-slider-nav w-round w-num" />
              </div>
            )}
          </div>
        </section>

        {/* ── CTA ──────────────────────────────────────── */}
        <section className="cta">
          <div className="w-layout-blockcontainer container w-container">
            <div data-w-id="99a78db7-c512-6498-64a2-203f6fca5214" className="cta-row">
              <h2 className="cta-title">
                {texts.ctaTitle || "Let's Build Something Extraordinary"}
              </h2>
              <div
                data-w-id="647cb6f4-8375-9ffb-91f8-50441f432260"
                className="theme-button-wrap"
              >
                <a href="/contact" className="btn-link-wrap color-white w-inline-block">
                  <div className="btn-text-wrap-02">
                    <div className="btn-text-box">
                      <div className="button-text color">
                        {texts.ctaButton || "Book a Consultation"}
                      </div>
                      <div className="button-text color">
                        {texts.ctaButton || "Book a Consultation"}
                      </div>
                    </div>
                    <div className="btn-text-box _02">
                      <img
                        loading="lazy"
                        src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6998826d2628d84392340359_btn-arrow.svg"
                        alt="btn-arrow"
                        className="arrow"
                      />
                      <img
                        loading="lazy"
                        src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6998826d2628d84392340359_btn-arrow.svg"
                        alt="btn-arrow"
                        className="arrow"
                      />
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
