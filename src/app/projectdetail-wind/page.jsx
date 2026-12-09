// "use client";
// import { useState } from "react";
// import ProjectSpecifications from "../components/ProjectSpecification";
// import AmenitiesSection from "../components/ProjectAminites";
// import ProjectGallery from "../components/ProjectGallery";
// import ProjectDetailIntro from "../components/ProjectDetailIntro";
// import LivingExperienceBanner from "../components/LivingExperience";
// import Header from "../components/Header";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";
// import { useGSAP } from "@gsap/react";
// import { useRef } from "react";
// import {
//   StaggerText,
//   TextFadeHorizontal,
//   TextFadeUp,
//   FlipRight,
//   FlipLeft,
//   TextFadeLeft,
//   TextFadeDown,
// } from "../components/TextFadeUp";

import ProjectlWindClient from "./ProjectlWindClient";

// gsap.registerPlugin(ScrollTrigger);

// export default function ProjectDetailTheWind() {
//   const advantages = [
//     {
//       title: "STRATEGIC CONNECTIVITY",
//       desc: "Porur offers seamless access to major corridors through Mount-Poonamallee Road, Chennai Bypass, and upcoming metro connectivity, ensuring faster daily travel across important residential, commercial, and employment destinations.",
//     },
//     {
//       title: "STRONG EMPLOYMENT ACCESS",
//       desc: "Close proximity to DLF Cybercity, L&T IT Park, and the Porur IT corridor supports continuous residential demand driven by working professionals and expanding employment opportunities.",
//     },
//     {
//       title: "ESTABLISHED SOCIAL INFRASTRUCTURE",
//       desc: "Leading destinations and essential lifestyle conveniences surrounding Porur create a well-developed residential ecosystem supporting comfortable everyday living for everyone.",
//     },
//     {
//       title: "LONG-TERM INVESTMENT POTENTIAL",
//       desc: "Rapid infrastructure growth, increasing residential demand, and strategic urban expansion continue strengthening Porur's position as one of Chennai's promising real estate investment destinations.",
//     },
//   ];

//   const strengths = [
//     {
//       title: "STRATEGIC LOCATION",
//       desc: "Well-connected to Porur’s key IT hubs, workplaces and everyday essentials.",
//       highlighted: true,
//       icon: "/images/icons/Infrastructure.svg",
//     },
//     {
//       title: "SMART VALUE LIVING",
//       desc: "A thoughtfully planned villa community with strong potential for future value.",
//       highlighted: false,
//       icon: "/images/icons/Quality.svg",
//     },
//     {
//       title: "PEACEFUL COMMUNITY",
//       desc: "Low-density villa living surrounded by open spaces and thoughtfully planned amenities.",
//       highlighted: false,
//       icon: "/images/icons/Value.svg",
//     },
//     {
//       title: "QUALITY INFRASTRUCTURE",
//       desc: "Modern infrastructure and essential services planned for effortless everyday living.",
//       highlighted: false,
//       icon: "/images/icons/CustomerSatisfaction.svg",
//     },
//   ];

//   const [activeTab, setActiveTab] = useState("MEDICAL FACILITIES");
//   const locationData = {
//     "MEDICAL FACILITIES": [
//       { name: "MIOT", distance: "6 Kms", time: "15 Mins" },
//       {
//         name: "Apollo Speciality Hospital, Vanagaram",
//         distance: "8.6 Kms",
//         time: "20 Mins",
//       },
//       {
//         name: "Sri Ramachandra Medical Centre",
//         distance: "5.3 Kms",
//         time: "12 Mins",
//       },
//     ],

//     "EDUCATIONAL INSTITUTIONS": [
//       { name: "PSBB Millennium School", distance: "0.6 Kms", time: "2 Mins" },
//       {
//         name: "St. Francis International School",
//         distance: "1.8 Kms",
//         time: "5 Mins",
//       },
//       {
//         name: "Omega International School",
//         distance: "1.6 Kms",
//         time: "4 Mins",
//       },
//       { name: "Madha Medical College", distance: "4.5 Kms", time: "10 Mins" },
//       { name: "SRM Dental College", distance: "6.5 Kms", time: "15 Mins" },
//       { name: "Anna University", distance: "13 Kms", time: "25 Mins" },
//       { name: "Madha Engineering College", distance: "5 Kms", time: "12 Mins" },
//       { name: "Pon Vidyashram School", distance: "1.5 Kms", time: "4 Mins" },
//       {
//         name: "Orchid International School",
//         distance: "2 Kms",
//         time: "5 Mins",
//       },
//       {
//         name: "Sri Ramachandra Medical College",
//         distance: "5.1 Kms",
//         time: "12 Mins",
//       },
//       {
//         name: "Little Flowers Matriculation School",
//         distance: "0.6 Kms",
//         time: "2 Mins",
//       },
//     ],

//     "WORK AND SHOPPING": [
//       { name: "DLF IT Park", distance: "7 Kms", time: "18 Mins" },
//       { name: "L&T", distance: "6.5 Kms", time: "15 Mins" },
//       { name: "Chennai Trade Centre", distance: "6.7 Kms", time: "15 Mins" },
//       { name: "Fintech City", distance: "6.5 Kms", time: "15 Mins" },
//       { name: "Porur Saravana Stores", distance: "5 Kms", time: "12 Mins" },
//       { name: "Commerzone", distance: "4.7 Kms", time: "10 Mins" },
//       { name: "RMZ Software Park", distance: "4.6 Kms", time: "10 Mins" },
//       { name: "Olympia Tech Park", distance: "8 Kms", time: "20 Mins" },
//       { name: "Mega Mart", distance: "5.6 Kms", time: "14 Mins" },
//       { name: "D Mart", distance: "5.5 Kms", time: "12 Mins" },
//     ],

//     METRO: [
//       {
//         name: "Chennai Trade Centre Metro",
//         distance: "6.3 Kms",
//         time: "15 Mins",
//       },
//       { name: "Chennai Airport Metro", distance: "8.5 Kms", time: "20 Mins" },
//       { name: "Guindy Metro", distance: "9.2 Kms", time: "22 Mins" },
//       { name: "Porur Metro", distance: "3.5 Kms", time: "8 Mins" },
//       { name: "Alandur Metro", distance: "9 Kms", time: "20 Mins" },
//     ],

//     // ENTERTAIMENT: [],
//   };

//   const tabs = [
//     "MEDICAL FACILITIES",
//     "EDUCATIONAL INSTITUTIONS",
//     // "Work and Shopping",
//     "WORK AND SHOPPING",
//     "METRO",
//     // "ENTERTAIMENT",
//   ];

//   const sectionRef = useRef(null);
//   const rowsRef = useRef([]);

//   const [activeIndex, setActiveIndex] = useState(null);
//   const handleCardClick = (index) => {
//     // Toggle the card open/closed on tap
//     setActiveIndex(activeIndex === index ? null : index);
//   };
//   useGSAP(
//     () => {
//       const rows = rowsRef.current;

//       // 1. Initial State: All rows set to low opacity & slightly shifted down
//       gsap.set(rows, { opacity: 0.15, y: 30 });

//       // 2. Timeline for Pinned Scroll Sequence
//       const tl = gsap.timeline({
//         scrollTrigger: {
//           trigger: sectionRef.current,
//           start: "top top",
//           end: "+=150%", // Scroll length to complete sequence
//           pin: true, // Pin section while scrolling
//           scrub: 1, // Smooth response to scroll
//         },
//       });

//       // 3. Reveal Each Row Sequentially
//       rows.forEach((row, index) => {
//         tl.to(
//           row,
//           {
//             opacity: 1,
//             y: 0,
//             duration: 1,
//             ease: "power2.out",
//           },
//           index * 1.2,
//         );
//       });
//     },
//     { scope: sectionRef },
//   );

//   return (
//     <div className="projectdetailpage">
//       <Header sec={"transperantBg"} />
//       <section className="relative w-full h-[800px] flex items-end overflow-hidden detailpageherobg">
//         <div className="absolute inset-0 -z-10 w-full h-[100%]">
//           <img
//             src="/images/thewind-banner.jpg"
//             alt="Mother Mira Projects Master Plan Layout"
//             className="h-[100%] projectdetailimgae"
//           />
//         </div>

//         {/* 3. Bottom Content Box */}
//         <div className="container w-full max-w-7xl mx-auto pb-22 sm:pb-22 z-10">
//           {/* Category Badge */}
//           <TextFadeLeft delay={0.2}>
//             <div className="">
//               <div className="flex items-center ">
//                 <span
//                   className="subheadingherobanner greencolor ourprojectsss uppercase !pr-[12px]"
//                   style={{ lineHeight: "120%" }}
//                 >
//                   MOTHER MIRA - THE WIND
//                 </span>
//                 <span
//                   style={{ lineHeight: "120%" }}
//                   className="subheadingherobanner greencolor ourprojectsss uppercase"
//                 >
//                   <div className="flex items-center gap-2 breadcrumtexxttt ">
//                     <img
//                       className="w-[22px] h-[22x] "
//                       src="/images/icons/map-pin.svg"
//                       alt=""
//                     />
//                     PORUR
//                   </div>
//                 </span>
//               </div>
//             </div>
//           </TextFadeLeft>

//           {/* Main Title */}
//           <TextFadeLeft delay={0.5}>
//             <h1 className="herobannerheading text-[#fff] mt-[10px]">
//               WELCOME TO THE WIND
//             </h1>
//           </TextFadeLeft>

//           {/* Subtle Horizontal Divider */}
//           <TextFadeLeft delay={0.8}>
//             <hr className="border-t border-white/20 w-full mb-5" />

//             {/* Breadcrumb Navigation */}
//             <nav className="flex items-center space-x-2 windbreadcrum">
//               <a href="/" className="text-[#FFFFFF80] paratext ">
//                 Home
//               </a>
//               <span className="text-[#FFFFFF80] paratext">&gt;</span>
//               <a href="/ourprojects" className="text-[#FFFFFF80] paratext ">
//                 Our Projects
//               </a>
//               <span className="text-[#FFFFFF80] paratext">&gt;</span>
//               <span className="paratext text-[rgba(255,255,255,0.85)]">
//                 Mother Mira-The Wind
//               </span>
//             </nav>
//           </TextFadeLeft>
//         </div>
//       </section>

//       <ProjectDetailIntro />

//       <section className="w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-12 bg-[#EDE8D0] border-b border-[#16161629]">
//         <div className="container max-w-7xl mx-auto flex flex-col items-center">
//           {/* Header Section */}
//           <div className="text-center max-w-7xl mb-12 sm:mb-16">
//             <TextFadeDown delay={0.12}>
//               <p className="subheadingtext uppercase blackcolor">WHY PORUR</p>
//             </TextFadeDown>
//             <TextFadeDown delay={0.14}>
//               <h2 className="mainheading orangeeecolor uppercase">
//                 PORUR&apos;S GROWTH
//                 <strong className="greencolor"> ADVANTAGE</strong>
//               </h2>
//             </TextFadeDown>
//             <TextFadeDown delay={0.15}>
//               <p className="blackcolor paratext mt-[10px] breakremove">
//                 Explore the advantages of living in Chennai&apos;s fast-growing
//                 <br />
//                 and well-connected Porur corridor.
//               </p>
//             </TextFadeDown>
//           </div>

//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 w-full gridaminiteddd">
//             {advantages.map((card, index) => (
//               <div
//                 key={index}
//                 className="relative group bg-[#004852] p-7 sm:p-8 rounded-2xl flex flex-col justify-start overflow-hidden min-h-[340px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl cursor-pointer"
//               >
//                 <span className="absolute -bottom-[1px] -right-4 pointer-events-none transition-transform duration-500 ease-out translate-y-1 group-hover:translate-y-5 hoverranimationnn">
//                   <img
//                     src="/images/m-texticon.svg"
//                     alt=""
//                     className="transition-all duration-300 opacity-100 group-hover:brightness-150"
//                   />
//                 </span>

//                 <div className="relative z-10 space-y-4">
//                   <h3 className="foundervoicesubtext text-[#FFFFFF]">
//                     {card.title}
//                   </h3>
//                   <p className="paratext text-[#EDE8D0]">{card.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="w-full py-16 sm:py-24 px-4 sm:px-8 bg-[#EDE8D0] locationadavantageeeesection">
//         <div className="container max-w-7xl mx-auto flex flex-col items-center">
//           {/* Header Section */}
//           <div className="text-center max-w-7xl mb-12">
//             <TextFadeUp delay={0.15}>
//               <p className="subheadingtext uppercase blackcolor">
//                 Location Advantage
//               </p>
//             </TextFadeUp>
//             <TextFadeUp delay={0.17}>
//               <h2 className="mainheading indicocolor uppercase">
//                 Connected{" "}
//                 <strong className="font-extrabold text-[#004852]">
//                   Lifestyle
//                 </strong>
//               </h2>
//             </TextFadeUp>
//             <TextFadeUp delay={0.18}>
//               <p className="blackcolor paratext mt-[10px] breakremove">
//                 Excellent connectivity to IT hubs, metro access, schools,
//                 hospitals, <br /> and key transport corridors across Chennai.
//               </p>
//             </TextFadeUp>
//           </div>

//           <TextFadeUp delay={0.15}>
//             <img src="/images/mapimage.png" alt="" />
//           </TextFadeUp>

//           {/* Bottom CTA */}
//           <div className="flex flex-col items-center mt-10 space-y-3 googlemapsssbutton">
//             <a href="https://maps.app.goo.gl/nxhuKCbKA2fZa4b56" target="_blank">
//               <button className=" uppercase cursor-pointer rounded-full border border-[#0048523D] bg-[#004852] text-[#EDE8D0] semibold paratext  buttonpading hover:bg-[#0c3835] hover:!text-white transition-colors duration-300">
//                 View Google Map
//               </button>
//             </a>
//           </div>
//         </div>
//       </section>

//       <section className="w-full py-16 sm:py-24 px-4 sm:px-8 bg-[#EDE8D0] !pt-0 border-b border-[#16161629]">
//         <div className="container max-w-5xl mx-auto flex flex-col items-center lg:!max-w-5xl">
//           {/* Top Pills Filter */}
//           <div className="flex flex-wrap justify-center gap-3 mb-10 mobileeedisplayslider medicallfacilitiesss">
//             {tabs.map((tab, index) => {
//               const isActive = activeTab === tab;
//               return (
//                 <button key={tab} onClick={() => setActiveTab(tab)}>
//                   {/* <TextFadeUp delay={index * 0.15}> */}
//                   <div
//                     className={`px-7 py-1.5 rounded-full buttonnntextsss paratext uppercase transition-all duration-300 cursor-pointer ${
//                       isActive
//                         ? "bg-[#004852] text-[#EDE8D0] shadow-md semibold"
//                         : "bg-[#E7DEC0] text-[#1f2933] hover:bg-[#E2DCC6] border border-[#1616163D]"
//                     }`}
//                   >
//                     {tab}
//                   </div>
//                   {/* </TextFadeUp> */}
//                 </button>
//               );
//             })}
//           </div>

//           {/* Outer Fieldset Card Container */}
//           <div className="w-full border border-[#004852]/20 rounded-2xl p-6 sm:p-10 pt-2 sm:pt-4 relative mt-10 mobileeeslidmobilee">
//             {/* Section Title embedded in top border line */}
//             <div className="text-center -mt-8 sm:-mt-10 mb-6">
//               <span className="bg-[#EDE8D0] px-4 inline-block herobannerheading greencolor">
//                 {activeTab}
//               </span>
//             </div>

//             {/* Table Rows */}
//             <div className="space-y-4">
//               {locationData[activeTab].map((item, index) => (
//                 <div key={index}>
//                   {/* <TextFadeUp delay={index * 0.2}> */}
//                   <div className="grid grid-cols-12 items-center text-xs sm:text-sm text-[#004852] tracking-wide py-1.5 mb-0">
//                     {/* Location Name */}
//                     <div className="col-span-6 sm:col-span-6 uppercase pr-2 semibold paratext blackcolor">
//                       {item.name}
//                     </div>

//                     {/* Distance */}
//                     <div className="col-span-3 sm:col-span-3 text-center border-l border-r border-[#004852]/20 pl-2 semibold paratext greencolor">
//                       {item.distance}
//                     </div>

//                     {/* Time */}
//                     <div className="col-span-3 sm:col-span-3 text-right border-l border-[#004852]/20 pl-2 semibold paratext greencolor">
//                       {item.time}
//                     </div>
//                   </div>
//                   {/* </TextFadeUp> */}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       <AmenitiesSection />
//       <ProjectSpecifications />

//       <section className="w-full py-16 sm:py-24 px-4 sm:px-8 lg:px-16 bg-[#EDE8D0] border-b border-[#16161629]">
//         <div className="container max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
//           {/* Left Content Side */}
//           <div className="lg:col-span-6 space-y-8">
//             {/* Header Title */}
//             <div className="mb-[30px]">
//               <TextFadeUp delay={0.2}>
//                 <p className="subheadingtext uppercase blackcolor">
//                   WHY CHOOSE THE Wind?
//                 </p>
//               </TextFadeUp>

//               <TextFadeUp delay={0.5}>
//                 <h2 className="mainheading indicocolor uppercase w-max">
//                   Wind <strong className="greencolor">Advantages</strong>
//                 </h2>
//               </TextFadeUp>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 aboutsssssection projectdetailpage">
//               {/* {strengths.map((item, index) => (
//                 <div key={index}>
//                   <TextFadeUp delay={index * 0.15}>
//                     <div className="boxcardss group p-6 sm:p-7 rounded-2xl flex flex-col justify-between min-h-[160px] bg-[#C9A24B] text-[#0c3835] transition-all duration-500 ease-in-out hover:bg-[#004852] hover:text-white hover:-translate-y-1 hover:shadow-xl overflow-hidden">
//                       <div>
//                         <img
//                           src={item.icon}
//                           alt=""
//                           className="transition-all duration-500 ease-in-out group-hover:brightness-0 group-hover:invert"
//                         />
//                       </div>

//                       <div>
//                         <h3 className="foundervoicesubtext greencolor mt-[20px] transition-colors duration-500 ease-in-out group-hover:!text-white">
//                           {item.title}
//                         </h3>

//                         {item.desc && (
//                           <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-in-out group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-[10px] ">
//                             <p className="paratext overflow-hidden transition-colors duration-500 ease-in-out text-[#0c3835]/80 group-hover:text-[#EDE8D0]">
//                               {item.desc}
//                             </p>
//                           </div>
//                         )}
//                       </div>
//                     </div>
//                   </TextFadeUp>
//                 </div>
//               ))} */}

//               {strengths.map((item, index) => {
//                 const isActive = activeIndex === index;

//                 return (
//                   <div key={index} onClick={() => handleCardClick(index)}>
//                     <TextFadeUp delay={index * 0.15}>
//                       <div
//                         className={`boxcardss group p-6 sm:p-7 rounded-2xl flex flex-col justify-between min-h-[160px] transition-all duration-500 ease-in-out cursor-pointer overflow-hidden ${
//                           isActive
//                             ? "bg-[#004852] text-white -translate-y-1 shadow-xl"
//                             : "bg-[#C9A24B] text-[#0c3835] sm:hover:bg-[#004852] sm:hover:text-white sm:hover:-translate-y-1 sm:hover:shadow-xl"
//                         }`}
//                       >
//                         <div>
//                           <img
//                             src={item.icon}
//                             alt=""
//                             className={`transition-all duration-500 ease-in-out ${
//                               isActive
//                                 ? "brightness-0 invert"
//                                 : "group-hover:brightness-0 group-hover:invert"
//                             }`}
//                           />
//                         </div>

//                         <div>
//                           <h3
//                             className={`foundervoicesubtext greencolor mt-[20px] transition-colors duration-500 ease-in-out ${
//                               isActive
//                                 ? "!text-white"
//                                 : "group-hover:!text-white"
//                             }`}
//                           >
//                             {item.title}
//                           </h3>

//                           {item.desc && (
//                             <div
//                               className={`grid opacity-0 transition-all duration-500 ease-in-out ${
//                                 isActive
//                                   ? "grid-rows-[1fr] opacity-100 mt-[10px]"
//                                   : "grid-rows-[0fr] group-hover:grid-rows-[1fr] group-hover:opacity-100 group-hover:mt-[10px]"
//                               }`}
//                             >
//                               <p
//                                 className={`paratext overflow-hidden transition-colors duration-500 ease-in-out ${
//                                   isActive
//                                     ? "text-[#EDE8D0]"
//                                     : "text-[#0c3835]/80 group-hover:text-[#EDE8D0]"
//                                 }`}
//                               >
//                                 {item.desc}
//                               </p>
//                             </div>
//                           )}
//                         </div>
//                       </div>
//                     </TextFadeUp>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>

//           {/* Right Side Rounded Image */}
//           <div className="lg:col-span-6 flex justify-center lg:justify-end mobilimagee   ">
//             <img
//               src="/images/project-detail/windimage.jpg"
//               alt="Mother Mira Villa Street View"
//               className="rounded-[15px]"
//             />
//           </div>
//         </div>
//       </section>

//       <ProjectGallery />

//       <LivingExperienceBanner />
//     </div>
//   );
// }

export const metadata = {
  title: "The Wind | Gated Community Villas Near Porur by Mother Mira",
  description:
    "The Wind by Mother Mira offers 142 gated 3 and 4 BHK villas, a clubhouse and security in Kolapakkam, with DLF Cybercity and L&T IT Park close by in Chennai.",

  openGraph: {
    title: "The Wind | Gated Community Villas Near Porur by Mother Mira",
    description:
      "The Wind by Mother Mira offers 142 gated 3 and 4 BHK villas, a clubhouse and security in Kolapakkam, with DLF Cybercity and L&T IT Park close by in Chennai.",
    url: "https://mothermira.com/the-wind",
    siteName: "Mother Mira",
    images: [
      {
        url: "https://mothermira.com/images/og-wind.jpg",
        width: 1200,
        height: 630,
        alt: "The Wind | Gated Community Villas Near Porur by Mother Mira",
      },
    ],
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "The Wind | Gated Community Villas Near Porur by Mother Mira",
    description:
      "The Wind by Mother Mira offers 142 gated 3 and 4 BHK villas, a clubhouse and security in Kolapakkam, with DLF Cybercity and L&T IT Park close by in Chennai.",
    images: ["https://mothermira.com/images/og-wind.jpg"],
  },
};

export default function ProjectDetailTheWind() {
  return <ProjectlWindClient />;
}
