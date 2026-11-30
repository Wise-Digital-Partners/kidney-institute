import React from "react";
import { graphql } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";

import Layout from "../components/Layout";
import SearchEngineOptimization from "../components/SEO";
import {
  Accordion,
  AccordionItem,
  AccordionItemButton,
  AccordionItemHeading,
  AccordionItemPanel,
  AccordionItemState,
} from "react-accessible-accordion";
import ValueProps from "../components/Repeating/ValueProps";
import Resources from "../components/Repeating/Resources";
import CallToAction from "../components/Repeating/CTA";
import ButtonGhost from "../components/Button/ButtonGhost";

const faqs = [
  {
    question: "Where is La Quinta Kidney Center?",
    answer: "La Quinta Kidney Center is at 43576 Washington Street, Suite 101, La Quinta, CA 92253, just off Fred Waring Drive. Our Coachella Valley Nephrology office shares the building in Suite 100. You can reach the dialysis clinic at (760) 200-1000.",
    linkText: "(760) 200-1000",
    href: "tel:7602001000",
  },
  {
    question: "What types of dialysis does La Quinta Kidney Center offer?",
    answer: "La Quinta Kidney Center offers hemodialysis and peritoneal dialysis. Hemodialysis patients usually come in three times a week, for three to four hours per visit. Your nephrologist helps you choose the option that fits your health and your routine, and you can read how each treatment works before you decide.",
    linkText: "how each treatment works",
    href: "https://www.kidneyinstitutes.com/dialysis-services",
  },
  {
    question: "Who is the medical director at La Quinta Kidney Center?",
    answer: "Dr. Naren Chandrashekar, a board-certified nephrologist, is the on-site medical director of La Quinta Kidney Center. He has cared for Coachella Valley patients since 2002 and also directs the Kidney Institute at Eisenhower Medical Center in Rancho Mirage. You can meet our physicians and care team before your first visit.",
    linkText: "meet our physicians and care team",
    href: "https://www.kidneyinstitutes.com/team",
  },
  {
    question: "Can I get dialysis in La Quinta while I’m visiting for the winter?",
    answer: "Contact us before you arrive, and we’ll check whether we can treat you at La Quinta Kidney Center during your stay. Our team can also help you plan dialysis around your travels, whether you’re coming to the desert or heading home.",
    linkText: "plan dialysis around your travels",
    href: "https://www.kidneyinstitutes.com/traveling-on-dialysis",
  },
  {
    question: "What should I do before my first visit?",
    answer: "Visit our patient resources page to fill out your new patient forms and check the insurance plans we accept. That way, we’re ready to begin your care when you arrive.",
    linkText: "patient resources page",
    href: "https://www.kidneyinstitutes.com/resources",
  },
  {
    question: "Do I need to be on dialysis to see a kidney doctor in La Quinta?",
    answer: "No. Our Coachella Valley Nephrology office in Suite 100 sees patients who are not on dialysis. Our nephrologists diagnose and treat kidney disease, high blood pressure, and electrolyte disorders. Call (760) 200-1000 to book a visit.",
    linkText: "diagnose and treat kidney disease",
    href: "https://www.kidneyinstitutes.com/nephrology",
  },
];

const Page = ({ data }) => {
  return (
    <Layout headerHasBorder={true}>
      <SearchEngineOptimization
        documentTitle="La Quinta Kidney Center | Dialysis Clinic in La Quinta, CA"
        title="La Quinta Kidney Center | Dialysis Clinic in La Quinta, CA"
        description="Independent, physician-owned dialysis in La Quinta, CA, with hemodialysis, peritoneal dialysis, and an on-site medical director. Call us to plan your care."
        // openGraphImage={data.openGraphImage.publicURL}
        // twitterOpenGraphImage={data.twitterOpenGraphImage.publicURL}

        canonical="https://www.kidneyinstitutes.com/la-quinta-kidney-center"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id":
                "https://www.kidneyinstitutes.com/la-quinta-kidney-center#webpage",
              url: "https://www.kidneyinstitutes.com/la-quinta-kidney-center",
              name: "La Quinta Kidney Center | Dialysis Clinic in La Quinta, CA",
              isPartOf: {
                "@id": "https://www.kidneyinstitutes.com/#website",
              },
              primaryImageOfPage: {
                "@id":
                  "https://www.kidneyinstitutes.com/la-quinta-kidney-center#primaryimage",
              },
              about: {
                "@id": "https://www.kidneyinstitutes.com/#location-la-quinta",
              },
              mainEntity: {
                "@id": "https://www.kidneyinstitutes.com/#location-la-quinta",
              },
              inLanguage: "en-US",
            },
            {
              "@type": "MedicalClinic",
              "@id": "https://www.kidneyinstitutes.com/#location-la-quinta",
              name: "La Quinta Kidney Center",
              url: "https://www.kidneyinstitutes.com/la-quinta-kidney-center",
              description:
                "Nephrology and dialysis clinic in La Quinta, California, part of Kidney Institute of the Desert.",
              telephone: "+1-760-200-1000",
              address: {
                "@type": "PostalAddress",
                streetAddress: "43576 Washington St., Suite 101",
                addressLocality: "La Quinta",
                addressRegion: "CA",
                postalCode: "92253",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 33.732025,
                longitude: -116.3029615,
              },
              hasMap:
                "https://www.google.com/maps/place/?q=place_id:ChIJSQT6O0L52oAR4t4w3Od55a4",
              image: {
                "@id":
                  "https://www.kidneyinstitutes.com/la-quinta-kidney-center#primaryimage",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                  opens: "05:30",
                  closes: "18:00",
                },
              ],
              medicalSpecialty: "https://schema.org/Nephrologic",
              areaServed: [
                {
                  "@type": "City",
                  name: "La Quinta",
                  containedInPlace: {
                    "@type": "State",
                    name: "California",
                  },
                },
                {
                  "@type": "City",
                  name: "Indian Wells",
                  containedInPlace: {
                    "@type": "State",
                    name: "California",
                  },
                },
                {
                  "@type": "City",
                  name: "Bermuda Dunes",
                  containedInPlace: {
                    "@type": "State",
                    name: "California",
                  },
                },
                {
                  "@type": "City",
                  name: "Palm Desert",
                  containedInPlace: {
                    "@type": "State",
                    name: "California",
                  },
                },
              ],
              sameAs: [
                "https://www.google.com/maps/place/?q=place_id:ChIJSQT6O0L52oAR4t4w3Od55a4",
              ],
              parentOrganization: {
                "@id": "https://www.kidneyinstitutes.com/#organization",
              },
              mainEntityOfPage: {
                "@id":
                  "https://www.kidneyinstitutes.com/la-quinta-kidney-center#webpage",
              },
              availableService: [
                {
                  "@type": "MedicalProcedure",
                  name: "Hemodialysis",
                },
                {
                  "@type": "MedicalProcedure",
                  name: "Peritoneal dialysis",
                },
              ],
            },
            {
              "@type": "ImageObject",
              "@id":
                "https://www.kidneyinstitutes.com/la-quinta-kidney-center#primaryimage",
              url: "https://www.kidneyinstitutes.com/static/c6aa5f161ea8e9d2d78b4071a4215d83/d84fc/la-quinta-hero.jpg",
              contentUrl:
                "https://www.kidneyinstitutes.com/static/c6aa5f161ea8e9d2d78b4071a4215d83/d84fc/la-quinta-hero.jpg",
            },
            {
              "@type": "MedicalBusiness",
              "@id": "https://www.kidneyinstitutes.com/#organization",
              name: "Kidney Institute of the Desert",
              url: "https://www.kidneyinstitutes.com/",
              logo: {
                "@id": "https://www.kidneyinstitutes.com/#logo",
              },
            },
            {
              "@type": "WebSite",
              "@id": "https://www.kidneyinstitutes.com/#website",
              url: "https://www.kidneyinstitutes.com/",
              name: "Kidney Institute of the Desert",
            },
            {
              "@type": "ImageObject",
              "@id": "https://www.kidneyinstitutes.com/#logo",
              url: "https://www.kidneyinstitutes.com/static/ea94a5b767f30e2decfc8f9e920d35db/Logo-grayscale%20stacked.png",
            },
            {
              "@type": "FAQPage",
              "@id": "https://www.kidneyinstitutes.com/la-quinta-kidney-center#faq",
              mainEntity: faqs.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
          ],
        }}
      />

      <section className="md:bg-gray-50 pt-6 md:py-24 mb-20 md:mb-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-y-8 md:gap-x-8 lg:gap-x-16 items-center">
            <div className="order-2 md:order-1">
              <div className="bg-[#A68098] rounded text-center text-white text-xs font-semibold px-2 py-1 inline-flex mb-6">
                Dialysis Clinic
              </div>
              <h1>La Quinta Kidney Center: Dialysis Center in La Quinta, CA</h1>
              <p>{"La Quinta Kidney Center is an independent, physician-owned dialysis clinic at 43576 Washington Street, Suite 101, in La Quinta, California. The clinic is part of "}<a href="https://www.kidneyinstitutes.com/" className="font-bold text-[#162d6d]">{"Kidney Institute of the Desert"}</a>{" and has been Medicare-certified since 2011. Nephrologist Dr. Naren Chandrashekar serves as its on-site medical director."}</p>
              <p>{"Hearing that you need dialysis can stop you in your tracks. It’s normal to worry about your schedule, your energy, and what treatment will feel like. Here in La Quinta, you won’t figure it out alone."}</p>
              <p>{"From your first visit, a nephrologist, nurses, a dietitian, and a social worker are on your side, and together they build a care plan around your life. Getting started is simple: "}<a href="https://www.kidneyinstitutes.com/resources" className="font-bold text-[#162d6d]">{"complete your new patient paperwork"}</a>{" before you come in, and we’ll be ready to welcome you, kidney warrior."}</p>
              <ul className="space-y-2">
                <li className="flex items-center text-secondary-900 font-semibold text-sm">
                  <img src={data.mapPin.publicURL} alt="" className="mr-3" />
                  <a
                    href="https://goo.gl/maps/HG6V5oVz9VL26cYJ8"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary-900"
                  >
                    43576 Washington St. Suite 101, La Quinta, CA 92253
                  </a>
                </li>
                <li className="flex items-center text-secondary-900 font-semibold text-sm">
                  <img src={data.clock.publicURL} alt="" className="mr-3" />
                  <span>Monday to Saturday 5:30 a.m. to 6:00 p.m.</span>
                </li>
                <li className="flex items-center text-secondary-900 font-semibold text-sm">
                  <img src={data.phone.publicURL} alt="" className="mr-3" />
                  <a href="tel:7602001000" className="hover:text-primary-900">
                    (760) 200-1000
                  </a>
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2">
              <GatsbyImage
                image={data.hero.childImageSharp.gatsbyImageData}
                width="560"
                className="rounded-xl md:rounded-4xl"
                alt="La Quinta Kidney Center dialysis clinic on Washington Street in La Quinta"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mb-20 md:mb-32">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-y-8 md:gap-x-8 lg:gap-x-14 items-center mb-20 md:mb-32">
            <div>
              <GatsbyImage
                image={data.dialysis.childImageSharp.gatsbyImageData}
                width="560"
                className="rounded-xl md:rounded-4xl"
                alt="Hemodialysis station at La Quinta Kidney Center"
              />
            </div>
            <div>
              <h2>Easy Access to Dialysis Services in La Quinta</h2>
              <p>{"Our La Quinta clinic offers both "}<a href="https://www.kidneyinstitutes.com/dialysis-services" className="font-bold text-[#162d6d]">{"hemodialysis and peritoneal dialysis"}</a>{", so your treatment can fit your health and your daily life. Most hemodialysis patients visit three times a week, for three to four hours each time."}</p>
              <p>{"The clinic has 28 dialysis stations. Head nurse Yvonne Hamilton leads our La Quinta nursing team, and her nurses check on your comfort and answer your questions during your visits."}</p>
              <p>{"Spending the winter in La Quinta? Reach out before you arrive, and we’ll see about "}<a href="https://www.kidneyinstitutes.com/traveling-on-dialysis" className="font-bold text-[#162d6d]">{"arranging dialysis during your stay"}</a>{" at our Washington Street clinic."}</p>
              <ButtonGhost href="/dialysis-services" text="Learn More" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-y-8 md:gap-x-8 lg:gap-x-14 items-center">
            <div className="order-2 md:order-1">
              <h2>Top Nephrology Experts By Your Side</h2>
              <p>{"At La Quinta Kidney Center, you see your medical director in person, not on a screen miles away. "}<a href="https://www.kidneyinstitutes.com/team" className="font-bold text-[#162d6d]">{"Dr. Naren Chandrashekar"}</a>{", a board-certified nephrologist, is the clinic’s on-site medical director."}</p>
              <p>{"He trained in internal medicine and nephrology at UT Southwestern Medical Center and has cared for Coachella Valley patients since 2002. His father, Dr. Jambur Chandrashekar, is one of the founding members of La Quinta Kidney Center."}</p>
              <p>{"Need to see a kidney doctor before or between treatments? Our "}<a href="https://www.kidneyinstitutes.com/rancho-mirage-coachella-valley-nephrology" className="font-bold text-[#162d6d]">{"Coachella Valley Nephrology office in La Quinta"}</a>{" is in the same building, in Suite 100. Your nephrologist and your dialysis team are steps apart."}</p>
              <ButtonGhost href="/nephrology" text="Learn More" />
            </div>
            <div className="order-1 md:order-2">
              <GatsbyImage
                image={data.nephrology.childImageSharp.gatsbyImageData}
                width="560"
                className="rounded-xl md:rounded-4xl"
                alt="Nephrologist meeting with a kidney patient at La Quinta Kidney Center"
              />
            </div>
          </div>
        </div>
      </section>

      <ValueProps
        content={[
          { text: "Board-certified nephrologist Dr. Naren Chandrashekar directs your care on-site at La Quinta Kidney Center." },
          { text: <>{"Our nurses guide your treatment, our dietitians help you "}<a href="https://www.kidneyinstitutes.com/kidney-nutrition-dialysis-diet" className="font-bold text-[#162d6d]">{"plan kidney-friendly meals"}</a>{" around potassium and phosphorus limits, and our social workers help with the everyday side of kidney care."}</> },
          { text: <>{"Find Suite 101 on Washington Street, just off Fred Waring Drive. Colonel Mitchell Paige Middle School is nearby, and our nephrology office is in the same building, in Suite 100. "}<a href="https://www.kidneyinstitutes.com/locations" className="font-bold text-[#162d6d]">{"View all locations"}</a>{"."}</> },
        ]}
      />
      <section className="mb-20 md:mb-32">
        <div className="container">
          <h2>Share Your La Quinta Experience</h2>
          <p>{"Treated at La Quinta Kidney Center? Your words can comfort the next kidney warrior who feels nervous about starting dialysis. "}<a href="https://www.kidneyinstitutes.com/review-us/" className="font-bold text-[#162d6d]">{"Leave a review"}</a>{" and tell us how your care has gone. Please keep private health details out of your review."}</p>
        </div>
      </section>
      <Resources />
      <section className="mb-20 md:mb-32">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-y-12 md:gap-x-10 lg:gap-x-20">
            <h2 className="md:col-start-1 md:col-span-5 font-body text-mobile-4xl md:text-4xl">La Quinta Kidney Center FAQ</h2>
            <Accordion allowZeroExpanded className="md:col-end-13 md:col-span-7 border-t border-solid border-black/30">
              {faqs.map(({ question, answer, linkText, href }) => {
                const linkAt = answer.indexOf(linkText);
                return (
                <AccordionItem key={question} className="border-b border-solid border-black/30 py-7">
                  <AccordionItemHeading aria-level={3}>
                    <AccordionItemButton className="flex items-center justify-between focus:outline-none">
                      <h3 role="presentation" className="font-body text-base font-semibold mb-0">{question}</h3>
                      <AccordionItemState>
                        {({ expanded }) => (
                          <i aria-hidden="true" className={`fal ${expanded ? "fa-minus" : "fa-plus"} text-xl text-primary-900 ml-6`} />
                        )}
                      </AccordionItemState>
                    </AccordionItemButton>
                  </AccordionItemHeading>
                  <AccordionItemPanel className="pt-4 animate-fadeIn">
                    <p className="mb-0">
                      {answer.slice(0, linkAt)}
                      <a href={href} className="font-bold text-[#162d6d]">{linkText}</a>
                      {answer.slice(linkAt + linkText.length)}
                    </p>
                  </AccordionItemPanel>
                </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </section>
      <CallToAction />
    </Layout>
  );
};

export const query = graphql`
  {
    openGraphImage: file(
      relativePath: { eq: "open-graph/facebook/La Quinta Kidney Center.jpg" }
    ) {
      publicURL
    }
    twitterOpenGraphImage: file(
      relativePath: { eq: "open-graph/twitter/La Quinta Kidney Center.jpg" }
    ) {
      publicURL
    }
    hero: file(relativePath: { eq: "Locations/la-quinta-hero.jpg" }) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED, width: 560)
      }
    }
    dialysis: file(relativePath: { eq: "Locations/dialysis.jpg" }) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED, width: 560)
      }
    }
    nephrology: file(relativePath: { eq: "Locations/nephrology.jpg" }) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED, width: 560)
      }
    }
    mapPin: file(relativePath: { eq: "global/map-pin.svg" }) {
      publicURL
    }
    clock: file(relativePath: { eq: "global/clock.svg" }) {
      publicURL
    }
    phone: file(relativePath: { eq: "global/phone.svg" }) {
      publicURL
    }
  }
`;
export default Page;
