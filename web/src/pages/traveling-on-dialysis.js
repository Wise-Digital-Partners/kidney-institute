import React from "react";
import { graphql } from "gatsby";
import { GatsbyImage } from "gatsby-plugin-image";
import AniLink from "gatsby-plugin-transition-link/AniLink";

import Layout from "../components/Layout";
import SearchEngineOptimization from "../components/SEO";
import CallToAction from "../components/Repeating/CTA";
import ButtonSolid from "../components/Button/ButtonSolid";
import {
  Accordion,
  AccordionItem,
  AccordionItemButton,
  AccordionItemHeading,
  AccordionItemPanel,
  AccordionItemState,
} from "react-accessible-accordion";

const faqs = [
  {
    question: "Can I get dialysis while visiting the Coachella Valley?",
    answer:
      "Yes. We can arrange dialysis at one of our four clinics in Indio, Rancho Mirage, Coachella, or La Quinta. Call (760) 347-8181 to ask about open days and times.",
  },
  {
    question: "Will you talk with my dialysis center back home?",
    answer:
      "Yes. We work with your home center, so your care stays consistent while you are here.",
  },
  {
    question: "How often is hemodialysis scheduled?",
    answer:
      "At our clinics, hemodialysis is scheduled three times a week. Each treatment lasts three to four hours.",
  },
  {
    question: "Can I travel if I do peritoneal dialysis at home?",
    answer:
      "Yes. Your supplies can be shipped to the place where you are staying. Talk with your care team before you leave, and know where the closest clinic is in case you need help.",
  },
  {
    question: "I am your patient, and I am leaving town. Can you help?",
    answer:
      "Yes. We help you find a dialysis center where you are going, and we send your records ahead.",
  },
];

const metaDescription =
  "Traveling on dialysis? We arrange treatment for visitors at four clinics in the Coachella Valley, near Palm Springs. Call (760) 347-8181 to plan your stay.";

const Page = ({ data }) => {
  const content = {
    dialysisClinics: [
      {
        image: data.indio.childImageSharp.gatsbyImageData,
        heading: "Kidney Institute of the Desert Indio",
        link: "/indio-kidney-institute",
      },
      {
        image: data.laQuinta.childImageSharp.gatsbyImageData,
        heading: "La Quinta Kidney Center",
        link: "/la-quinta-kidney-center",
      },
      {
        image: data.eisenhower.childImageSharp.gatsbyImageData,
        heading: "Kidney Institute at Eisenhower Medical Center",
        link: "/rancho-mirage-kidney-institute",
      },
      {
        image: data.coachella.childImageSharp.gatsbyImageData,
        heading: "Coachella Kidney Institute",
        link: "/coachella-kidney-institute",
      },
    ],
  };

  return (
    <Layout headerHasBorder={true}>
      <SearchEngineOptimization
        title="Traveling on Dialysis | Kidney Institute of the Desert"
        description={metaDescription}
        // openGraphImage={data.openGraphImage.publicURL}
        // twitterOpenGraphImage={data.twitterOpenGraphImage.publicURL}

        canonical="https://www.kidneyinstitutes.com/traveling-on-dialysis"
        schema={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "MedicalWebPage",
              "@id":
                "https://www.kidneyinstitutes.com/traveling-on-dialysis#webpage",
              url: "https://www.kidneyinstitutes.com/traveling-on-dialysis",
              name: "Traveling on Dialysis | Kidney Institute of the Desert",
              isPartOf: { "@id": "https://www.kidneyinstitutes.com/#website" },
              about: [
                {
                  "@id":
                    "https://www.kidneyinstitutes.com/#therapy-renal-dialysis",
                },
              ],
              primaryImageOfPage: {
                "@id":
                  "https://www.kidneyinstitutes.com/traveling-on-dialysis#primaryimage",
              },
              description: metaDescription,
              audience: { "@type": "MedicalAudience", audienceType: "Patient" },
              publisher: {
                "@id": "https://www.kidneyinstitutes.com/#organization",
              },
              mentions: [
                { "@id": "https://www.kidneyinstitutes.com/#clinic-indio" },
                { "@id": "https://www.kidneyinstitutes.com/#clinic-coachella" },
                { "@id": "https://www.kidneyinstitutes.com/#clinic-la-quinta" },
                {
                  "@id":
                    "https://www.kidneyinstitutes.com/#clinic-rancho-mirage",
                },
              ],
              hasPart: {
                "@id":
                  "https://www.kidneyinstitutes.com/traveling-on-dialysis#faq",
              },
              inLanguage: "en-US",
            },
            {
              "@type": "FAQPage",
              "@id":
                "https://www.kidneyinstitutes.com/traveling-on-dialysis#faq",
              url: "https://www.kidneyinstitutes.com/traveling-on-dialysis",
              isPartOf: {
                "@id":
                  "https://www.kidneyinstitutes.com/traveling-on-dialysis#webpage",
              },
              inLanguage: "en-US",
              mainEntity: faqs.map(({ question, answer }) => ({
                "@type": "Question",
                name: question,
                acceptedAnswer: { "@type": "Answer", text: answer },
              })),
            },
            {
              "@type": "ImageObject",
              "@id":
                "https://www.kidneyinstitutes.com/traveling-on-dialysis#primaryimage",
              url: "https://www.kidneyinstitutes.com/static/5e9ae24777fe330de8526dbd682f0e9c/d84fc/1.0-travel-hero.jpg",
            },
            {
              "@type": "MedicalClinic",
              "@id": "https://www.kidneyinstitutes.com/#clinic-coachella",
              name: "Coachella Kidney Institute",
              url: "https://www.kidneyinstitutes.com/coachella-kidney-institute",
            },
            {
              "@type": "MedicalClinic",
              "@id": "https://www.kidneyinstitutes.com/#clinic-indio",
              name: "Kidney Institute of the Desert, Indio",
              url: "https://www.kidneyinstitutes.com/indio-kidney-institute",
            },
            {
              "@type": "MedicalClinic",
              "@id": "https://www.kidneyinstitutes.com/#clinic-la-quinta",
              name: "La Quinta Kidney Center",
              url: "https://www.kidneyinstitutes.com/la-quinta-kidney-center",
            },
            {
              "@type": "MedicalClinic",
              "@id": "https://www.kidneyinstitutes.com/#clinic-rancho-mirage",
              name: "Kidney Institute at Eisenhower Medical Center",
              url: "https://www.kidneyinstitutes.com/rancho-mirage-kidney-institute",
            },
            {
              "@type": ["MedicalOrganization", "MedicalBusiness"],
              "@id": "https://www.kidneyinstitutes.com/#organization",
              name: "Kidney Institute of the Desert",
              url: "https://www.kidneyinstitutes.com/",
              logo: { "@id": "https://www.kidneyinstitutes.com/#logo" },
            },
            {
              "@type": "MedicalTherapy",
              "@id": "https://www.kidneyinstitutes.com/#therapy-renal-dialysis",
              name: "Dialysis",
              url: "https://www.kidneyinstitutes.com/dialysis-services",
              sameAs: "https://www.wikidata.org/wiki/Q202301",
            },
            {
              "@type": "WebSite",
              "@id": "https://www.kidneyinstitutes.com/#website",
              url: "https://www.kidneyinstitutes.com/",
              name: "Kidney Institute of the Desert",
              publisher: {
                "@id": "https://www.kidneyinstitutes.com/#organization",
              },
              inLanguage: "en-US",
            },
            {
              "@type": "ImageObject",
              "@id": "https://www.kidneyinstitutes.com/#logo",
              url: "https://www.kidneyinstitutes.com/static/ea94a5b767f30e2decfc8f9e920d35db/Logo-grayscale%20stacked.png",
              caption: "Kidney Institute Logo",
            },
          ],
        }}
      />

      <section className="pt-4 md:pt-24 mb-20 md:mb-24">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-y-8 md:gap-x-8 lg:gap-x-20 items-center">
            <div className="order-2 md:order-1">
              <h1>Traveling on Dialysis? Yes, You Can Go</h1>
              <p>
                Kidney failure doesn’t mean your travel days are over. Traveling
                on dialysis means planning your treatments before you leave, so
                your care continues while you are away.
              </p>
              <p className="mb-0">
                We know a trip can feel like a lot to arrange. Our team is here
                to help you, whether you are visiting the desert or heading out
                of town.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <GatsbyImage
                image={data.hero.childImageSharp.gatsbyImageData}
                width="560"
                className="rounded-xl md:rounded-4xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mb-20 md:mb-24">
        <div className="container">
          <header className="max-w-3xl mx-auto text-center">
            <h2 className="font-body text-mobile-4xl md:text-4xl">
              Visiting the Desert? Call Our Dialysis Team
            </h2>
            <p>Tell us when you will be here and where you are staying.</p>
            <ButtonSolid
              href="tel:+760-347-8181"
              text="Call (760) 347-8181"
              icon="fas fa-phone"
            />
          </header>
        </div>
      </section>

      <section className="mb-8 md:mb-32">
        <div className="container">
          <div className="bg-[#A68098] bg-opacity-20 px-6 py-20 rounded-xl md:rounded-3xl">
            <header className="max-w-3xl mx-auto text-center">
              <h2>Travel Options for Our Patients</h2>
              <p>
                Whether you do your dialysis at a center or at home, we can help
                you find clinics where you are going. We also send your records
                ahead to the center you will visit.
              </p>
              <p>
                Do you do peritoneal dialysis at home? Your supplies can be
                shipped to the place where you are staying. It’s still important
                to know where the closest clinic is, in case you forget
                something or need help checking your results.
              </p>
              <ButtonSolid modal="modal-contact" text="We’ll Help You Plan" />
            </header>
          </div>
        </div>
      </section>

      <section className="mb-18 md:mb-32">
        <div className="container">
          <header className="mb-10 md:mb-14 text-center max-w-2xl mx-auto">
            <h2 className="font-body text-mobile-4xl md:text-4xl">
              Just Visiting?
            </h2>
            <p className="mb-0">
              Please get in touch with us to see about accommodating you during
              your stay. If you plan to travel to Palm Springs or the Coachella
              Valley, we can arrange dialysis at one of our clinics while you’re
              in town:
            </p>
          </header>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-2.5 md:gap-x-6">
            {content.dialysisClinics.map((content, i) => {
              return (
                <AniLink
                  fade
                  to={content.link}
                  key={i}
                  className="group relative"
                >
                  <div className="rounded-xl overflow-hidden mb-3">
                    <GatsbyImage
                      image={content.image}
                      alt={content.heading}
                      className="mx-auto w-full transform scale-100 md:group-hover:scale-110 transition-all duration-500 ease-linear"
                    />
                    <div className="bg-[#A68098] rounded border border-white text-center text-white text-xs font-semibold px-2 py-1 absolute top-4 right-4">
                      Dialysis
                    </div>
                  </div>
                  <p className="text-sm md:text-base font-heading font-semibold text-secondary-900 mb-0">
                    {content.heading}
                  </p>
                </AniLink>
              );
            })}
          </div>
          <div className="max-w-2xl mx-auto text-center mt-10 md:mt-14">
            <p>
              We work with your home center so your care stays consistent. Our
              nephrologists are the medical directors of our clinics, and they
              are in the building.
            </p>
            <ButtonSolid
              modal="modal-contact"
              text="Let’s Talk About Your Trip"
            />
          </div>
        </div>
      </section>

      <section className="mb-20 md:mb-32">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-body text-mobile-4xl md:text-4xl">
              Winter Visitors From the Midwest, Pacific Northwest and Canada
            </h2>
            <p>
              Do you spend the cold months in the desert? Your dialysis can be
              part of a normal, enjoyable season here.
            </p>
            <p>
              Winter is a busy time for us. Please call as soon as you know your
              travel dates, even if your plans may still change.
            </p>
            <p>Have these ready when you call:</p>
            <ul className="list-disc pl-6 mb-6">
              <li>The dates you plan to arrive and leave</li>
              <li>The city where you will stay</li>
              <li>The name and phone number of your home dialysis center</li>
              <li>
                Your insurance information, so you can ask about coverage before
                you book your trip
              </li>
            </ul>
            <p>
              We have served the desert since 1987. Our kidney doctors care for
              patients through Coachella Valley Nephrology, and you can read
              about{" "}
              <a
                href="https://www.kidneyinstitutes.com/nephrology"
                className="font-bold text-[#162d6d]"
              >
                our nephrology care
              </a>{" "}
              before you arrive.
            </p>
            <p className="mb-0">
              You can also look over our{" "}
              <a
                href="https://www.kidneyinstitutes.com/resources"
                className="font-bold text-[#162d6d]"
              >
                dialysis intake forms
              </a>{" "}
              in English or Spanish. Ask us which forms you need as a visitor.
              You choose what to share with us, and your information is
              protected under our{" "}
              <a
                href="https://www.kidneyinstitutes.com/privacy-policy"
                className="font-bold text-[#162d6d]"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="mb-20 md:mb-32">
        <div className="container">
          <div className="grid md:grid-cols-12 gap-y-12 md:gap-x-10 lg:gap-x-20">
            <h2 className="md:col-start-1 md:col-span-5 font-body text-mobile-4xl md:text-4xl">
              Visitor Dialysis Questions
            </h2>
            <Accordion
              allowZeroExpanded
              className="md:col-end-13 md:col-span-7 border-t border-solid border-black/30"
            >
              {faqs.map(({ question, answer }) => (
                <AccordionItem
                  key={question}
                  className="border-b border-solid border-black/30 py-7"
                >
                  <AccordionItemHeading aria-level={3}>
                    <AccordionItemButton className="flex items-center justify-between focus:outline-none">
                      <h3
                        role="presentation"
                        className="font-body text-base font-semibold mb-0"
                      >
                        {question}
                      </h3>
                      <AccordionItemState>
                        {({ expanded }) => (
                          <i
                            aria-hidden="true"
                            className={`fal ${
                              expanded ? "fa-minus" : "fa-plus"
                            } text-xl text-primary-900 ml-6`}
                          />
                        )}
                      </AccordionItemState>
                    </AccordionItemButton>
                  </AccordionItemHeading>
                  <AccordionItemPanel className="pt-4 animate-fadeIn">
                    <p className="mb-0">{answer}</p>
                  </AccordionItemPanel>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="mb-20 md:mb-32">
        <div className="container">
          <header>
            <h2 className="font-body text-mobile-4xl md:text-4xl mb-10 md:mb-16">
              Additional Resources
            </h2>
          </header>
          <div className="grid md:grid-cols-2 gap-y-10 md:gap-x-10 lg:gap-x-20 items-center">
            <AniLink fade to="/dialysis-services" className="group">
              <div className="overflow-hidden rounded-xl mb-6">
                <GatsbyImage
                  image={data.resources.childImageSharp.gatsbyImageData}
                  width="560"
                  className="transform scale-100 md:group-hover:scale-110 transition-all duration-500 ease-linear"
                />
              </div>
              <h3 className="text-3xl font-semibold">
                Easy Access to Dialysis Services
              </h3>
              <p className="mb-0">
                Our kidney specialists provide expert, supportive dialysis
                services. You’ll find our clinics at four convenient locations.
              </p>
            </AniLink>
            <AniLink
              fade
              to="/kidney-nutrition-dialysis-diet"
              className="group"
            >
              <div className="overflow-hidden rounded-xl mb-6">
                <GatsbyImage
                  image={data.diet.childImageSharp.gatsbyImageData}
                  width="560"
                  className="transform scale-100 md:group-hover:scale-110 transition-all duration-500 ease-linear"
                />
              </div>

              <h3 className="text-3xl font-semibold">
                Your Guide to a Kidney-Friendly Diet
              </h3>
              <p className="mb-0">
                What foods are good for your kidneys? What do you need to avoid?
                Visit our nutritionist guide.
              </p>
            </AniLink>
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
      relativePath: { eq: "open-graph/facebook/Travel.jpg" }
    ) {
      publicURL
    }
    twitterOpenGraphImage: file(
      relativePath: { eq: "open-graph/twitter/Travel.jpg" }
    ) {
      publicURL
    }
    hero: file(relativePath: { eq: "Resources/Travel/1.0-travel-hero.jpg" }) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED, width: 560)
      }
    }
    resources: file(
      relativePath: { eq: "Resources/Patient Forms/1.0-forms-hero.jpg" }
    ) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED, width: 560)
      }
    }
    diet: file(
      relativePath: { eq: "Resources/Nutrition/1.0-hero-nutrition.jpg" }
    ) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED, width: 560)
      }
    }
    indio: file(
      relativePath: {
        eq: "repeating/locations/Kidney Institute of the Desert Indio.jpg"
      }
    ) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED, width: 564)
      }
    }
    laQuinta: file(
      relativePath: { eq: "repeating/locations/La Quinta Kidney Center.jpg" }
    ) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED, width: 564)
      }
    }
    eisenhower: file(
      relativePath: {
        eq: "repeating/locations/Kidney Institute at Eisenhower Medical Center.jpg"
      }
    ) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED, width: 564)
      }
    }
    coachella: file(
      relativePath: { eq: "repeating/locations/Coachella Kidney Institute.jpg" }
    ) {
      childImageSharp {
        gatsbyImageData(layout: CONSTRAINED, width: 564)
      }
    }
  }
`;
export default Page;
