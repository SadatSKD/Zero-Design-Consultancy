import mongoose, { Schema, Document, Model } from "mongoose";

export interface ISiteSettings extends Document {
  phoneNumber: string;
  email: string;
  heroTitle: string;
  heroSubtitle: string;
  aboutSubtitle: string;
  aboutTitle: string;
  aboutText: string;
  aboutButtonText: string;
  aboutButtonLink: string;
  aboutStat1Num: string;
  aboutStat1Text: string;
  aboutStat2Num: string;
  aboutStat2Text: string;
  aboutStat3Num: string;
  aboutStat3Text: string;
  heroImageUrl: string;
  homeImages: Record<string, string>;
  partnerText: string;
  partnerLogos: string[];
  mainLogoUrl: string;
  footerLargeLogoUrl: string;
  footerImage: string;
  footerAddress: string;
  footerFacebook: string;
  footerLinkedin: string;
  footerCopyrightText: string;
  serviceText: string;
  insightsLabel: string;
  insightsTitle1: string;
  insightsTitle2: string;
  insightsTitle3: string;
  insight1Date: string;
  insight1Tag: string;
  insight1Link: string;
  insight1Title: string;
  insight2Date: string;
  insight2Tag: string;
  insight2Link: string;
  insight2Title: string;
  insight3Date: string;
  insight3Tag: string;
  insight3Link: string;
  insight3Title: string;
  updatedAt: Date;
}

const SiteSettingsSchema: Schema = new Schema(
  {
    phoneNumber: { type: String, default: "++87(123)09876" },
    email: { type: String, default: "info@dreemstudio.com" },
    heroTitle: { type: String, default: "Dreem Studio" },
    heroSubtitle: {
      type: String,
      default:
        "From concept to completion, we specialize in blending creativity with functionality.",
    },
    aboutSubtitle: { type: String, default: "About us" },
    aboutTitle: { type: String, default: "We are expert in house and office cleaning!" },
    aboutText: {
      type: String,
      default:
        "We’re a forward-thinking architecture firm committed to creating designs that are not only visually stunning but also environmentally responsible and functional",
    },
    aboutButtonText: { type: String, default: "More about us" },
    aboutButtonLink: { type: String, default: "/about" },
    aboutStat1Num: { type: String, default: "17" },
    aboutStat1Text: { type: String, default: "Years of experience" },
    aboutStat2Num: { type: String, default: "67+" },
    aboutStat2Text: { type: String, default: "Expert members" },
    aboutStat3Num: { type: String, default: "1M+" },
    aboutStat3Text: { type: String, default: "Fully satisfied clients" },
    heroImageUrl: {
      type: String,
      default:
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201.avif",
    },
    homeImages: {
      type: Map,
      of: String,
      default: {},
    },
    partnerText: {
      type: String,
      default: "Where architecture meets innovation and craftsmanship",
    },
    partnerLogos: {
      type: [String],
      default: [
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe83_53b94486f4808bb9b484e0b25de1e292_patner-1.svg",
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe82_3d87d137dc70438002daaf012ef1be17_patner-2.svg",
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe81_507850aaae064eb03cb3d77f53daa79e_patner-3.svg",
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe80_8299b88e099b6ba01d8abd0fd65967d8_patner-4.svg",
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe8a_aba6800ed92084740add3665d0df9059_pat-5.svg"
      ],
    },
    mainLogoUrl: {
      type: String,
      default: "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6993e87e5c9fb7ab98b7c968_16fbc52c8b926ebab0f096f301c66ee9_logo.svg",
    },
    footerLargeLogoUrl: {
      type: String,
      default: "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996abf3862d1ec14a7895de_16fbc52c8b926ebab0f096f301c66ee9_footer-logo.svg",
    },
    footerImage: {
      type: String,
      default: "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996aab9363a895e16676c78_modern-residential-district-with-green-roof-balcony-generated-by-ai%202.avif",
    },
    footerAddress: {
      type: String,
      default: "375 Greenfield Avenue, New Yerok, YK 12134, United Kingdom",
    },
    footerFacebook: {
      type: String,
      default: "https://www.facebook.com/",
    },
    footerLinkedin: {
      type: String,
      default: "https://www.linkedin.com/",
    },
    footerCopyrightText: {
      type: String,
      default: "© 2026 Optik , All Rights Reserved",
    },
    serviceText: {
      type: String,
      default: "We believe in creating meaningful, lasting connections through digital innovation whether it's",
    },
    insightsLabel: {
      type: String,
      default: "Insights",
    },
    insightsTitle1: {
      type: String,
      default: "Latest",
    },
    insightsTitle2: {
      type: String,
      default: "Thought from",
    },
    insightsTitle3: {
      type: String,
      default: "The Studio",
    },
    insight1Date: {
      type: String,
      default: "October 5, 2026",
    },
    insight1Tag: {
      type: String,
      default: "Architecture",
    },
    insight1Link: {
      type: String,
      default: "/blog/top-5-modern-architecture-trends-in-2025",
    },
    insight1Title: {
      type: String,
      default: "Top 5 Modern Architecture Trends in 2025",
    },
    insight2Date: {
      type: String,
      default: "October 4, 2026",
    },
    insight2Tag: {
      type: String,
      default: "Wellbeing",
    },
    insight2Link: {
      type: String,
      default: "/blog/how-architecture-impacts-mental-wellbeing",
    },
    insight2Title: {
      type: String,
      default: "How Architecture Impacts Mental Wellbeing",
    },
    insight3Date: {
      type: String,
      default: "October 3, 2026",
    },
    insight3Tag: {
      type: String,
      default: "Award",
    },
    insight3Link: {
      type: String,
      default: "/blog/the-story-of-our-award-winning-project",
    },
    insight3Title: {
      type: String,
      default: "The Story of Our Award Winning Project",
    },
  },
  { timestamps: true }
);

export const SiteSettings: Model<ISiteSettings> =
  mongoose.models.SiteSettings ||
  mongoose.model<ISiteSettings>("SiteSettings", SiteSettingsSchema);
