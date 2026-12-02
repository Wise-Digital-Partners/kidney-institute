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
import Testimonials from "../components/Repeating/Testimonials";
import ValueProps from "../components/Repeating/ValueProps";
import Resources from "../components/Repeating/Resources";
import CallToAction from "../components/Repeating/CTA";
import ButtonGhost from "../components/Button/ButtonGhost";

const faqs = [
  {
    question: "Where is the Coachella Kidney Institute?",
    answer: "The Coachella Kidney Institute is a dialysis clinic at 1413 6th Street, Coachella, CA 92236. It is in downtown Coachella, near City Hall and the post office. Call the clinic at (760) 391-5300.",
  },
  {
    question: "What are the hours at the Coachella clinic?",
    answer: "Our Coachella clinic treats patients on Mondays, Wednesdays, and Fridays, from 5:30 a.m. to 6:00 p.m. Call the clinic at (760) 391-5300 with scheduling questions. Need another day? Our Indio clinic is open Monday through Saturday, from 5:30 a.m. to 6:00 p.m. Call the Indio clinic at (760) 347-8181.",
  },
  {
    question: "What kind of dialysis does the Coachella clinic offer?",
    answer: "The Coachella Kidney Institute offers in-center hemodialysis. Nurses and trained technicians are with you at every session. Peritoneal dialysis, a home treatment, is available through our Indio clinic. To compare dialysis options, call our main dialysis line at (760) 347-8181. Our team will explain which clinic can help.",
    linkText: "dialysis options",
    href: "https://www.kidneyinstitutes.com/dialysis-services",
  },
  {
    question: "Is the Coachella Kidney Institute Medicare-certified?",
    answer: "Yes. The clinic has been Medicare-certified since 2013. It is part of Kidney Institute of the Desert, an independent, physician-owned practice serving the Coachella Valley since 1987.",
  },
  {
    question: "How do I become a new patient at the Coachella clinic?",
    answer: "Fill out our new patient forms before your first visit, then call (760) 391-5300. You can also ask your doctor for a referral. The information you share is voluntary and protected under HIPAA and our Privacy Policy.",
    linkText: "new patient forms",
    href: "https://www.kidneyinstitutes.com/resources",
  },
];

const Page = ({ data }) => {
  return (
    <Layout headerHasBorder={true}>
      <SearchEngineOptimization
        documentTitle="Coachella Clinic | Coachella Kidney Institute Dialysis"
        title="Coachella Clinic | Coachella Kidney Institute Dialysis"
        description="Visit our Coachella clinic at 1413 6th St. for in-center hemodialysis from a bilingual, physician-owned team. Open Mon, Wed, Fri from 5:30 a.m. Call today."
        // openGraphImage={data.openGraphImage.publicURL}
        // twitterOpenGraphImage={data.twitterOpenGraphImage.publicURL}

        canonical="https://www.kidneyinstitutes.com/coachella-kidney-institute"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "WebPage",
              "@id":
                "https://www.kidneyinstitutes.com/coachella-kidney-institute#webpage",
              url: "https://www.kidneyinstitutes.com/coachella-kidney-institute",
              name: "Coachella Clinic | Coachella Kidney Institute Dialysis",
              isPartOf: {
                "@id": "https://www.kidneyinstitutes.com/#website",
              },
              primaryImageOfPage: {
                "@id":
                  "https://www.kidneyinstitutes.com/coachella-kidney-institute#primaryimage",
              },
              about: {
                "@id": "https://www.kidneyinstitutes.com/#location-coachella",
              },
              mainEntity: {
                "@id": "https://www.kidneyinstitutes.com/#location-coachella",
              },
              inLanguage: "en-US",
            },
            {
              "@type": "MedicalClinic",
              "@id": "https://www.kidneyinstitutes.com/#location-coachella",
              name: "Coachella Kidney Institute",
              url: "https://www.kidneyinstitutes.com/coachella-kidney-institute",
              description:
                "Nephrology and dialysis clinic in Coachella, California, part of Kidney Institute of the Desert.",
              telephone: "+1-760-391-5300",
              address: {
                "@type": "PostalAddress",
                streetAddress: "1413 6th St.",
                addressLocality: "Coachella",
                addressRegion: "CA",
                postalCode: "92236",
                addressCountry: "US",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: 33.67843,
                longitude: -116.1775417,
              },
              hasMap:
                "https://www.google.com/maps/place/?q=place_id:ChIJY0ObM4lY2oARReOrfc4ZIYs",
              image: {
                "@id":
                  "https://www.kidneyinstitutes.com/coachella-kidney-institute#primaryimage",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Wednesday", "Friday"],
                  opens: "05:30",
                  closes: "18:00",
                },
              ],
              medicalSpecialty: "https://schema.org/Nephrologic",
              areaServed: [
                {
                  "@type": "City",
                  name: "Coachella",
                  containedInPlace: {
                    "@type": "State",
                    name: "California",
                  },
                },
                {
                  "@type": "City",
                  name: "Mecca",
                  containedInPlace: {
                    "@type": "State",
                    name: "California",
                  },
                },
                {
                  "@type": "City",
                  name: "Thermal",
                  containedInPlace: {
                    "@type": "State",
                    name: "California",
                  },
                },
              ],
              sameAs: [
                "https://www.google.com/maps/place/?q=place_id:ChIJY0ObM4lY2oARReOrfc4ZIYs",
              ],
              parentOrganization: {
                "@id": "https://www.kidneyinstitutes.com/#organization",
              },
              mainEntityOfPage: {
                "@id":
                  "https://www.kidneyinstitutes.com/coachella-kidney-institute#webpage",
              },
              availableService: [
                {
                  "@type": "MedicalProcedure",
                  name: "In-center hemodialysis",
                },
              ],
            },
            {
              "@type": "ImageObject",
              "@id":
                "https://www.kidneyinstitutes.com/coachella-kidney-institute#primaryimage",
              url: "https://www.kidneyinstitutes.com/static/7980abcec932121cc32bd685fd46f5e7/d84fc/coachella-hero.jpg",
              contentUrl:
                "https://www.kidneyinstitutes.com/static/7980abcec932121cc32bd685fd46f5e7/d84fc/coachella-hero.jpg",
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
              "@id": "https://www.kidneyinstitutes.com/coachella-kidney-institute#faq",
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
              <h1>Coachella Kidney Institute: Dialysis Clinic in Coachella, CA</h1>
              <p>The Coachella Kidney Institute is a Medicare-certified dialysis clinic at 1413 6th Street in downtown Coachella. Our Coachella clinic is close to City Hall and the post office, so care is easy to find.</p>
              <p>{"We are part of "}<a href="https://www.kidneyinstitutes.com/about-us" className="font-bold text-[#162d6d]">{"Kidney Institute of the Desert"}</a>{", an independent, physician-owned practice serving the Valley since 1987. The clinic has been Medicare-certified since 2013. Kidney warriors in the eastern Coachella Valley can get care close to home. Our bilingual team knows this community. We treat you with care and respect at every visit."}</p>
              <ul className="space-y-2">
                <li className="flex items-center text-secondary-900 font-semibold text-sm">
                  <img src={data.mapPin.publicURL} alt="" className="mr-3" />
                  <a
                    href="https://goo.gl/maps/VGR6Ywq8BK1i3V2J7"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-primary-900"
                  >
                    1413 6th St. Coachella, CA 92236
                  </a>
                </li>
                <li className="flex items-center text-secondary-900 font-semibold text-sm">
                  <img src={data.clock.publicURL} alt="" className="mr-3" />
                  <span>Monday, Wednesday, Friday 5:30 a.m. to 6:00 p.m.</span>
                </li>
                <li className="flex items-center text-secondary-900 font-semibold text-sm">
                  <img src={data.phone.publicURL} alt="" className="mr-3" />
                  <a href="tel:760-391-5300" className="hover:text-primary-900">
                    (760) 391-5300
                  </a>
                </li>
              </ul>
            </div>
            <div className="order-1 md:order-2">
              <GatsbyImage
                image={data.hero.childImageSharp.gatsbyImageData}
                width="560"
                className="rounded-xl md:rounded-4xl"
                alt="Coachella Kidney Institute dialysis clinic at 1413 6th Street in downtown Coachella"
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
                alt="In-center hemodialysis chairs at the Coachella Kidney Institute dialysis clinic"
              />
            </div>
            <div>
              <h2>Our Coachella Clinic: In-Center Hemodialysis Close to Home</h2>
              <p>{"A kidney failure diagnosis is a lot to take in. Kidney failure, also called end-stage renal disease (ESRD), means your kidneys can no longer do their job. Our Coachella clinic offers "}<a href="https://www.kidneyinstitutes.com/dialysis-services" className="font-bold text-[#162d6d]">{"in-center hemodialysis"}</a>{", which means treatment at our clinic instead of at home."}</p>
              <p>{"Nurses and trained technicians are with you at every session. Treatments run three times a week, usually three to four hours each."}</p>
              <p>{"We are on 6th Street in downtown Coachella, near City Hall and the post office. You spend less time driving and more time recovering. Patients from Coachella, Mecca, and Thermal can get treatment here without driving to Indio."}</p>
              <p>{"Dr. Jambur Chandrashekar is one of the founding members of the Coachella Kidney Institute. He has cared for Valley patients since 1979."}</p>
              <p>{"We treat patients on Mondays, Wednesdays, and Fridays, starting as early as 5:30 a.m. Need a different day? Our "}<a href="https://www.kidneyinstitutes.com/indio-kidney-institute" className="font-bold text-[#162d6d]">{"Indio clinic"}</a>{" is open Monday through Saturday. It also offers peritoneal dialysis, a home treatment option."}</p>
              <p>{"Spending the winter in the desert? Our team helps visiting patients plan for "}<a href="https://www.kidneyinstitutes.com/traveling-on-dialysis" className="font-bold text-[#162d6d]">{"dialysis while traveling"}</a>{"."}</p>
              <ButtonGhost href="/dialysis-services" text="Learn More" ariaLabel="Learn more about dialysis services" />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-y-8 md:gap-x-8 lg:gap-x-14 items-center">
            <div className="order-2 md:order-1">
              <h2>Kidney Doctors Who Lead Your Care in Coachella</h2>
              <p>{"Coachella Valley Nephrology is our physician practice. Two board-certified nephrologists lead it: "}<a href="https://www.kidneyinstitutes.com/team" className="font-bold text-[#162d6d]">{"Dr. Naren Chandrashekar and Dr. Jambur Chandrashekar"}</a>{"."}</p>
              <p>{"Between them, they trained in India, Ireland, Canada, Los Angeles, Boston, and Dallas. That is worldwide expertise by your side."}</p>
              <p>{"We are independent and physician-owned. Our medical directors are on-site at our clinics. That is the Kidney Institute difference: your doctors are in the building, not on a screen."}</p>
              <p>{"Need an office visit with a nephrologist? "}<a href="https://www.kidneyinstitutes.com/indio-coachella-valley-nephrology" className="font-bold text-[#162d6d]">{"Coachella Valley Nephrology sees patients in Indio"}</a>{" and La Quinta. Call (760) 360-4433 to schedule."}</p>
              <p>{"You can also learn how we "}<a href="https://www.kidneyinstitutes.com/nephrology" className="font-bold text-[#162d6d]">{"diagnose and treat kidney disease"}</a>{"."}</p>
              <ButtonGhost href="/nephrology" text="Learn More" ariaLabel="Learn more about dialysis services" />
            </div>
            <div className="order-1 md:order-2">
              <GatsbyImage
                image={data.nephrology.childImageSharp.gatsbyImageData}
                width="560"
                className="rounded-xl md:rounded-4xl"
                alt="Nephrologist explaining treatment options to a kidney patient in Coachella"
              />
            </div>
          </div>
        </div>
      </section>

      <ValueProps
        content={[
          {
            heading: "Expert Care",
            text: "Our nephrologists are trained around the world and across the United States. They take time to explain your condition and your options clearly. They use plain language, so you know what comes next.",
          },
          {
            heading: "Friendly & Supportive Specialists",
            text: <>{"Our nurses, technicians, dietitians, and social workers support you every step of the way. Our dietitians help you build a "}<a href="https://www.kidneyinstitutes.com/kidney-nutrition-dialysis-diet" className="font-bold text-[#162d6d]">{"kidney-friendly eating plan"}</a>{". Our bilingual team makes each visit feel a little less like a clinic and a little more like home."}</>,
          },
          {
            heading: "Convenient Locations",
            text: <>{"Find us on 6th Street in downtown Coachella, near City Hall. Treatment runs Monday, Wednesday, and Friday, starting at 5:30 a.m. Want to compare clinics? See "}<a href="https://www.kidneyinstitutes.com/locations" className="font-bold text-[#162d6d]">{"all of our locations"}</a>{"."}</>,
          },
        ]}
      />
      <Testimonials />
      <section className="mb-20 md:mb-32">
        <div className="container">
          <p>{"Want to hear from more kidney warriors? Read "}<a href="https://www.kidneyinstitutes.com/testimonials" className="font-bold text-[#162d6d]">{"what our patients say"}</a>{"."}</p>
        </div>
      </section>
      <Resources />
      <section className="mb-20 md:mb-32">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-y-12 md:gap-x-10 lg:gap-x-20">
            <h2 className="md:col-start-1 md:col-span-5 font-body text-mobile-4xl md:text-4xl">Coachella Clinic Questions, Answered</h2>
            <Accordion allowZeroExpanded className="md:col-end-13 md:col-span-7 border-t border-solid border-black/30">
              {faqs.map(({ question, answer, linkText, href }) => {
                const linkAt = linkText ? answer.indexOf(linkText) : -1;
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
                      {linkAt < 0 ? answer : (
                        <>
                          {answer.slice(0, linkAt)}
                          <a href={href} className="font-bold text-[#162d6d]">{linkText}</a>
                          {answer.slice(linkAt + linkText.length)}
                        </>
                      )}
                    </p>
                  </AccordionItemPanel>
                </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </section>
      <CallToAction
        locationHref="/locations"
        subtext="Our goal is to build a relationship with each patient and develop individual treatment plans. Call the Coachella clinic at (760) 391-5300, or get in touch today. Come see why kidney warriors across the eastern Valley trust our Coachella clinic."
      />
    </Layout>
  );
};

export const query = graphql`
  {
    openGraphImage: file(
      relativePath: { eq: "open-graph/facebook/Coachella Kidney Institute.jpg" }
    ) {
      publicURL
    }
    twitterOpenGraphImage: file(
      relativePath: { eq: "open-graph/twitter/Coachella Kidney Institute.jpg" }
    ) {
      publicURL
    }
    hero: file(relativePath: { eq: "Locations/coachella-hero.jpg" }) {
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
