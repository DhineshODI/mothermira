"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import TestimonialSlider from "./components/TestimonialSlider";
import LivingExperienceBanner from "./components/LivingExperience";
import Header from "./components/Header";
import Counter from "./components/Counter";
import {
  TextFadeDown,
  TextFadeHorizontal,
  TextFadeUp,
} from "./components/TextFadeUp";
import Link from "next/link";

export default function Home() {
  const strengths = [
    {
      title: "INFRASTRUCTURE",
      description: "Well-planned layouts and essential infrastructure",
      image: "/images/home/image1.jpg",
    },
    {
      title: "QUALITY",
      description: "Focused on durable construction standards",
      image: "/images/home/image2.jpg",
    },
    {
      title: "VALUE",
      description: "Maximum benefit for your investment",
      image: "/images/home/image3.jpg",
    },
    {
      // title: "CUSTOMER SATISFACTION",
      title: "Goodwill",
      description: "Built on transparency & reliability",
      // image: "/images/home/image4.jpg",
      image: "/images/home/image5.jpeg",
    },
  ];

  const specs = [
    { label: "TOTAL UNITS", value: "142 VILLAS" },
    { label: "SIZE IN SQ. FT.", value: "5.70 ACRES" },
    { label: "BEDROOMS", value: "3 & 4 BHK" },
    { label: "SIZE IN SQ. FT.", value: "1200 - 3000" },
  ];

  return (
    <>
      <Header sec={"transperantBg"} />
      <div className="relative">
        <div>
          <img
            className="w-full fordesktop"
            src="/images/home/mothermira-hero-banner-new.jpg"
          />
          <img
            className="w-full formobilee"
            src="/images/home/mobilemothermirabanner.jpg"
          />
        </div>
      </div>

      <section className="relative w-full bg-[#EEE8D0] overflow-hidden text-center buildontrusthomepage">
        {/* Main Title Header */}

        <TextFadeUp delay={0.6}>

          <h1 className="uppercase seotextheading truestedddpadding">Mother Mira</h1>
          <h2 className="builtttonalwayshome greencolorss">
            Built on Trust Always
          </h2>
        </TextFadeUp>

        <div className="container max-w-5xl mx-auto flex flex-col items-center">
          <TextFadeDown delay={0.9}>
            <p
              className="mainheading missionclasss paragraphfont mt-[50px]"
              style={{ lineHeight: "107%" }}
            >
              <span className="semibold">Mother Mira</span> Industries Limited,{" "}
              <br />
              established in Chennai in 1994, <br /> develops value-driven real
              estate with clear legal <br /> compliance and{" "}
              <span className="semibold">quality infrastructure.</span>
            </p>

            {/* <p
              className="mainheading missionclasss paragraphfont mt-[50px]"
              style={{ lineHeight: "107%" }}
            >
              <span className="semibold">Mother Mira</span> Industries Limited,{" "}
              <br />
              established in Chennai in 1994, <br /> develops value-driven real
              estate with legal <br /> compliance &{" "}
              <span className="semibold">quality infrastructure.</span>
            </p> */}

            <p className="builtontrustpara mt-[40px] wecreateee">
              We create secure, future-ready assets that deliver long-term{" "}
              <br />
              appreciation and practical living for every customer consistently.
            </p>
          </TextFadeDown>

          {/* Pill CTA Button */}

          <div className="borderbuttonexplore relative mt-[50px] w-full">
            <Link
              href="/aboutus"
              className="project-button cursor-pointer rounded-full border border-[#0048523D] bg-[#004852] text-[#EDE8D0] semibold paratext  buttonpading hover:bg-[#0c3835]  transition-colors duration-300"
            >
              EXPLORE MORE
            </Link>
          </div>
        </div>

        {/* Bottom Hero Stats Box with Background Image Overlay */}
        <div className="relative container w-full max-w-6xl mx-auto flex flex-col justify-end p-8 sm:p-12 text-white">
          {/* Overlay Content */}

        <h2 className="uppercase seotextheading !text-[#fff] margintop10">
          trusted builders in chennai 
        </h2>
          <div className="relative z-10 max-w-7xl mx-auto text-center flex flex-col items-center">
            {/* "Trusted 32+ Years" Counter Display */}
            <div className="flex items-baseline justify-center gap-3 mb-4 butoonconteebd">
              <TextFadeHorizontal direction="left" delay={0.6}>
                <span
                  className="secondheading semibold"
                  style={{ lineHeight: "100%" }}
                >
                  Trusted
                </span>
              </TextFadeHorizontal>

              <div className="relative flex items-start">
                <Counter end={30} />

                <span className="slimfontthin plusfont">+</span>
              </div>

              <TextFadeHorizontal direction="left" delay={0.6}>
                <span
                  className="secondheading semibold"
                  style={{ lineHeight: "100%" }}
                >
                  Years
                </span>
              </TextFadeHorizontal>
            </div>

            {/* Bottom Paragraph Description */}
            <div className="flex justify-center">
              <div className="newcontentttttwidth">
                <p className="builtontrustpara text-[#fff] brnone">
                  A Legacy of Trust. A Vision for Tomorrow.
                </p>

                <p className="builtontrustpara whitecolor mt-[15px] breakremove lefttttext">
                  With a rich business legacy spanning over 35 years, the Mira
                  Group has established a strong presence across multiple
                  sectors, built on the foundations of trust, integrity, and
                  excellence. Carrying forward this legacy, Mother Mira
                  Industries Ltd. (MMIL), real estate builders in Chennai has
                  ventured into premium real estate development with its
                  prestigious flagship project, THE WIND, located at Kolapakkam,
                  Chennai.
                </p>

                <p className="builtontrustpara whitecolor mt-[15px] breakremove lefttttext">
                  Featuring 142 premium villas complemented by a world-class
                  clubhouse and lifestyle amenities, THE WIND is thoughtfully
                  designed to offer an exceptional living experience that blends
                  contemporary architecture, elegant living spaces, comfort, and
                  exclusivity. With an unwavering commitment to quality,
                  innovation, and customer satisfaction, Mother Mira aspires to
                  create landmark residential communities that redefine premium
                  living and deliver lasting value for generations to come.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-6 md:px-12 lg:px-20 bg-[#EEE8D0] keyssectionbg">
        <div className="container max-w-7xl mx-auto">
          {/* Main Heading with Motion Fade-Up */}

          <TextFadeUp delay={0.15} direction="left">
            <h2 className="salesfooterrr paragraphfont blackcolor">
              Key strengths that define{" "}
              <strong className="greencolor">
                Mother Mira’s <br />
                developments
              </strong>
              , delivering consistent value <br /> to every customer
            </h2>
          </TextFadeUp>

          {/* <div className="space-y-12 md:space-y-16 mt-10">
              {strengths.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.1,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="group border-b border-[#0c3835]/15 mb-10"
                >
                  <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-12 keystrengthsection ">
                      <div className="md:col-span-5 flex flex-col items-start justify-center">
                        <span className="inline-block bg-[#004852]  uppercase  px-4 py-1.5 mb-4 twentyfourpixel text-[#fff] semibold">
                          {item.title}
                        </span>

                        <p className="builtontrustpara blackcolor w-[65%]">
                          {item.description}
                        </p>
                      </div>

                      <div className="md:col-span-7 flex justify-end">
                        <div className="relative imageesectionhome ">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>  */}

          <div className="relative mt-10 space-y-0 motionnndivvvsection">
            {strengths.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                // Sticky position and dynamic top index create the stacking overlapping effect
                style={{
                  top: `${index * 40 + 80}px`,
                }}
                className="sticky bg-[#eee8d0] border-b border-[#0c3835]/15 mb-10 group  overflow-hidden"
              >
                <div className="max-w-6xl mx-auto p-6 md:p-10 paddingrightandleft">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center pb-6 keystrengthsection">
                    {/* Left Side: Tag Title & Description */}
                    <div className="md:col-span-5 flex flex-col items-start justify-center leftsidesetionkeystreghths">
                      {/* Badge Tag */}
                      <span className="inline-block bg-[#004852] uppercase px-4 py-1.5 mb-4 keystrighthsectioncontent text-[#fff] semibold rounded">
                        {item.title}
                      </span>

                      {/* Description */}
                      <p className="keystrighthsectionpara blackcolor w-[65%]">
                        {item.description}
                      </p>
                    </div>

                    {/* Right Side: Rounded Card Image */}
                    <div className="md:col-span-7 flex justify-end flexsectionnn rightsidesetionkeystreghths">
                      <div className="relative imageesectionhome overflow-hidden rounded-xl">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="perfectfamilysection relative">
        <TextFadeUp delay={0.6}>
          <div className="padingggtopimage">
            <img src="/images/perfectfamily.jpg" />
          </div>
        </TextFadeUp>
        <div className="absolute imagecontenttttt w-full">
          <div className="flex flex-col justify-center items-center">
            <TextFadeDown delay={0.6}>
              <h2 className="semibold blackcolor fiftypixel">
                Discover value living for your
              </h2>
            </TextFadeDown>

            <TextFadeDown delay={0.8}>
              <h3 className="perfecthomefont greencolor">
                {" "}
                <span className="thinfont indicocolor">PERFECT </span> HOME{" "}
              </h3>
            </TextFadeDown>
          </div>
        </div>

        <div className="absolute top-0 z-1000 inbodyimageee padingggtopimage">
          {/* <img src="/images/perfectfamily-transperant.png" /> */}
          <img src="/images/perfectfamily-transperant.png" />
        </div>
      </section>

      <section className="relative w-full bg-[#f4f3e8] py-16 px-4 sm:px-8 lg:px-16 overflow-hidden projecthomebannersec">
        <div className="container max-w-7xl mx-auto  projectbannercontainer">
          <div className="contenthomepagesection">
            <div className="w-max">
              <div>
                <TextFadeHorizontal direction="right" delay={0.3}>
                  <p className="subheadingtext uppercase blackcolor">PREMIUM</p>
                </TextFadeHorizontal>
                <div className="flex gap-1 items-end">
                  <TextFadeHorizontal direction="right" delay={0.4}>
                    <h2
                      className="secondheading indicocolor uppercase"
                      style={{ lineHeight: "90%" }}
                    >
                      <strong style={{ lineHeight: "90%" }}>VILLA </strong>
                    </h2>
                  </TextFadeHorizontal>

                  <TextFadeHorizontal direction="right" delay={0.5}>
                    <h3 className="subheadingtext">
                      <strong>COMMUNITY </strong>{" "}
                    </h3>
                  </TextFadeHorizontal>
                </div>
              </div>

              <TextFadeHorizontal direction="right" delay={0.7}>
                <div className="inline-flex items-center space-x-1.5 bg-[#004852] px-3.5 py-1 mt-[5px] ml-[20px] leftsidezero">
                  <img
                    className="h-[22px] w-[18px]"
                    src="/images/home/location-icon.svg"
                    alt=""
                  />
                  <span
                    className="ml-[5px] text-[#fff] semibold addressstyle "
                    style={{ letterSpacing: "6px", lineHeight: "100%" }}
                  >
                    KOLAPAKKAM, PORUR
                  </span>
                </div>
              </TextFadeHorizontal>

              <TextFadeHorizontal direction="right" delay={0.9}>
                <p className="blackcolor paratext mt-[12px] ml-[20px] brnone leftsidezero kolappakampara">
                  Premium villas with quality construction, gated living, and
                  thoughtfully <br /> planned community infrastructure.
                </p>
              </TextFadeHorizontal>
            </div>
          </div>

          <div className="leftsidesectioncontent">
            {/* <TextFadeUp delay={0.8}> */}
            <h4
              className="thirdheading w-max text-end"
              style={{ lineHeight: "100%" }}
            >
              <strong>
                VALUE LIVING <br /> IN PERFECT HOME
              </strong>
            </h4>
            {/* </TextFadeUp> */}

            {/* <TextFadeUp delay={0.8}> */}
            <p className="builtontrustpara blackcolor premisumvillasend">
              Premium villas in a well-connected and peaceful environment
            </p>
            {/* </TextFadeUp> */}

            {/* <TextFadeUp delay={0.8}> */}
            <a
              href="/projectdetail-wind"
              className="project-button bg-[#004852] mt-[15px] text-[#fff] cursor-pointer rounded-full semibold paratext  buttonpading hover:bg-[#0c3835] transition-colors duration-300"
              style={{ letterSpacing: "1px" }}
            >
              VIEW PROJECT
            </a>
            {/* </TextFadeUp> */}
          </div>

          <div className="text-left space-y-2 pl-2 detailsectionproject">
            {specs.map((item, idx) => (
              <div key={idx}>
                {/* <TextFadeUp delay={0.8}> */}
                <p className="blackcolor paratext ">{item.label}</p>
                <p className="builtontrustpara blackcolor uppercase boldfont">
                  {item.value}
                </p>
                {/* </TextFadeUp> */}
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialSlider />
      <LivingExperienceBanner />
    </>
  );
}
