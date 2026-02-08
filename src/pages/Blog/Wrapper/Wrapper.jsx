import React, { useEffect, useState } from "react";
import AOS from 'aos';
import 'aos/dist/aos.css';
import imgWrap1 from "./image/Rectangle.png";
import imgWrap2 from "./image/Rectangle (1).png";
import imgWrap3 from "./image/Rectangle (2).png";
import imgWrap4 from "./image/Rectangle (3).png";
import imgWrap5 from "./image/Rectangle (4).png";
import imgWrap6 from "./image/Rectangle (5).png";
import imgWrap7 from "./image/Rectangle (6).png";
import imgWrap8 from "./image/Rectangle (7).png";
import imgWrap9 from "./image/Rectangle (8).png";

import userwrap1 from "./image/Ellipse.png";
import userwrap2 from "./image/Ellipse (1).png";
import userwrap3 from "./image/Ellipse (2).png";
import userwrap4 from "./image/Ellipse (3).png";
import userwrap5 from "./image/Ellipse (4).png";
import userwrap6 from "./image/Ellipse (5).png";
import userwrap7 from "./image/Ellipse (6).png";

import imgWrap10 from "./image/Rectangle (11).png";
import imgWrap11 from "./image/Rectangle (12).png";
import imgWrap12 from "./image/Rectangle (13).png";
import imgWrap13 from "./image/Rectangle (14).png";
import imgWrap14 from "./image/Rectangle (15).png";
import imgWrap15 from "./image/Rectangle (16).png";
import imgWrap16 from "./image/Rectangle (17).png";
import imgWrap17 from "./image/Rectangle (18).png";
import imgWrap18 from "./image/Rectangle (19).png";

import userwrap8 from "./image/Ellipse (7).png";
import userwrap9 from "./image/Ellipse (8).png";
import userwrap10 from "./image/Ellipse (9).png";
import userwrap11 from "./image/Ellipse (10).png";
import userwrap12 from "./image/Ellipse (11).png";
import userwrap13 from "./image/Ellipse (12).png";
import userwrap14 from "./image/Ellipse (13).png";
import userwrap15 from "./image/Ellipse (14).png";
import userwrap16 from "./image/Ellipse (15).png";

const Wrapper = () => {
  const [cards, setCards] = useState({});
  const [cards2, setCards2] = useState({});
  const [isFirstPage, setIsFirstPage] = useState(true);
  useEffect(() => {
    const datacards1 = {
      id1: {
        img: imgWrap1,
        a: "Data exported by Team Cloud organization",
        p: "An internal investigation recently uncovered a vulnerability (identified as CVE-2022-21706) in Zulip’s invitation links.",
        img2: userwrap1,
        p2: "Cameron Williamson",
        date: "July 1, 2023",
      },
      id2: {
        img: imgWrap2,
        a: "Swap long video calls and emails for asynchronous video",
        p: "Meetings are essential for communication and team building, but they’re often unproductive. Asynchronous video to the rescue.",
        img2: userwrap2,
        p2: "Robert Fox",
        date: "June 21, 2023",
      },
      id3: {
        img: imgWrap3,
        a: "Flexibility reigns: six key takeaways from Frontiers 2023",
        p: "The future of work is having a digital HQ that works for you.",
        img2: userwrap3,
        p2: "Jenny Wilson",
        date: "June 10, 2023",
      },
      id4: {
        img: imgWrap4,
        a: "Team plus Sales Cloud: Your sales team’s new digital HQ",
        p: "Why everyone on your sales team will benefit from our app’s killer features.",
        img2: null,
        p2: "Kathryn Murphy",
        date: "May 11, 2023",
      },
      id5: {
        img: imgWrap5,
        a: "What is digital culture?",
        p: "The teams best prepared for change use modern digital communication tools, feel comfortable learning new ones and continually adapt how they work.",
        img2: userwrap4,
        p2: "Devon Lane",
        date: "May 22, 2023",
      },
      id6: {
        img: imgWrap6,
        a: "Steve Dotto’s top 10 tips for overcoming workplace hiccups",
        p: "The executive producer of Dotto Tech shares his favorite Slack strategies for conquering common challenges in the digital-first workplace.",
        img2: null,
        p2: "Theresa Webb",
        date: "April 4, 2023",
      },
      id7: {
        img: imgWrap7,
        a: "What’s new in Team: iPad updates, split-screen view and more",
        p: "An internal investigation recently uncovered a vulnerability (identified as CVE-2022-21706) in Zulip’s invitation links.",
        img2: userwrap5,
        p2: "Eleanor Pena",
        date: "March 18, 2023",
      },
      id8: {
        img: imgWrap8,
        a: "Drive more efficiency and cost savings with these updates to Workflow Builder",
        p: "New and upcoming automation features help your teams do more with less.",
        img2: userwrap6,
        p2: "Jerome Bell",
        date: "February 12, 2023",
      },
      id9: {
        img: imgWrap9,
        a: "7 tips to onboard sales reps with ease",
        p: "The executive producer of Dotto Tech shares his favorite Slack strategies for conquering common challenges in the digital-first workplace.",
        img2: userwrap7,
        p2: "Savannah Nguyen",
        date: "January 7, 2023",
      },
    };
    const datacards2 = {
      id1: {
        img: imgWrap10,
        a: "Team Security Update",
        p: "Because we take security, privacy, and transparency very seriously, we are sharing the details of a recent incident.",
        img2: userwrap8,
        p2: "Bessie Cooper",
        date: "December 24, 2022",
      },
      id2: {
        img: imgWrap11,
        a: "Everything you need to know about our first price change and plan updates",
        p: "Over the years, we have transformed TeamApp from a channel-based messaging app to your digital HQ, adding more value to empower our customers.",
        img2: userwrap9,
        p2: "Kristin Watson",
        date: "December 10, 2022",
      },
      id3: {
        img: imgWrap12,
        a: "New profile updates enhance hybrid work experience for teams",
        p: "Introducing new ways to foster connection, collaboration and inclusion with teammates in your digital HQ.",
        img2: userwrap10,
        p2: "Wade Warren",
        date: "November 20, 2022",
      },
      id4: {
        img: imgWrap13,
        a: "A new look and improved functionality for the TeamApp iPad",
        p: "Introducing ways to help you stay productive, organized and connected from anywhere.",
        img2: userwrap11,
        p2: "Jenny Wilson",
        date: "November 4, 2022",
      },
      id5: {
        img: imgWrap14,
        a: "Leveling the playing field in the new hybrid workplace",
        p: "Data from the TeamForum reveals alarming discrepancies between who is and isn’t coming into the office.",
        img2: userwrap12,
        p2: "Floyd Miles",
        date: "October 30, 2022",
      },
      id6: {
        img: imgWrap15,
        a: "Everything you need to know about our first price change and plan updates",
        p: "Over the years, we have transformed TeamApp from a channel-based messaging app to your digital HQ, adding more value to empower our customers",
        img2: userwrap13,
        p2: "Cody Fisher",
        date: "October 14, 2022",
      },
      id7: {
        img: imgWrap16,
        a: "Exploring better ways to work",
        p: "Reimagining work and management for a more flexible, productive and balanced future.",
        img2: userwrap14,
        p2: "Guy Hawkins",
        date: "September 1, 2022",
      },
      id8: {
        img: imgWrap17,
        a: "Winning the war for talent in the post-pandemic world",
        p: "Future Forum study of 10,000 knowledge workers shows that 93% want flexibility in when and how they work; more than half are open to a job change.",
        img2: userwrap15,
        p2: "Mark Brooklyn",
        date: "July 29, 2022",
      },
      id9: {
        img: imgWrap18,
        a: "Say hello to the updated TeamApp Forum",
        p: "Bring all the magic of the community right into TeamApp.",
        img2: userwrap16,
        p2: "Jane Cooper",
        date: "July 11, 2022",
      },
    };
    setCards(datacards1);
    setCards2(datacards2);
  }, []);


  useEffect(() => {
  AOS.init({
    duration: 800, 
    once: false,  
  });
}, []);


useEffect(() => {
  AOS.refresh();
},[isFirstPage]);

const handlePageChange = (status) => {
    setIsFirstPage(status);
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };


  return (
    <section className="bg-white py-16 px-4">
      <div className="max-w-7xl mx-auto container">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-[#1D1C1D] mb-4">Blog</h2>
          <p className="text-[#454545] text-lg max-w-2xl">
            Open-source threaded team chat that helps teams stay productive and
            focused.
          </p>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(isFirstPage ? cards : cards2).map(([key, value],index) => (
            <li data-aos="fade-up" data-aos-delay={index * 100} key={key} className="flex flex-col group cursor-pointer " >
              <div className="overflow-hidden rounded-xl mb-4 h-60">
                <img
                  src={value.img}
                  alt={value.a}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col flex-grow">
                <a
                  href="#"
                  className="text-xl font-bold text-[#1264A3] hover:underline mb-3 leading-tight"
                >
                  {value.a}
                </a>
                <p className="text-[#454545] text-sm mb-6 line-clamp-3">
                  {value.p}
                </p>
                <div className="mt-auto flex items-center gap-3">
                  {value.img2 && (
                    <img
                      src={value.img2}
                      alt={value.p2}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                  )}
                  <div className="flex items-center gap-2 text-sm text-[#454545]">
                    <span className="font-semibold">{value.p2}</span>
                    <span className="text-gray-400">|</span>
                    <span>{value.date}</span>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-16 flex justify-center gap-4">
          {/* Agar 2-betda bo'lsak, "Prev" chiqadi */}
          {!isFirstPage && (
            <button
              onClick={() => handlePageChange(true)}
              className="px-8 py-3 border-2 border-gray-400 text-gray-600 font-bold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Prev
            </button>
          )}

          {/* Agar 1-betda bo'lsak, "Next" chiqadi */}
          {isFirstPage && (
            <button
              onClick={() => handlePageChange(false)}
              className="px-8 py-3 border-2 border-[#5468E7] text-[#5468E7] font-bold rounded-lg hover:bg-[#5468E7] hover:text-white transition-colors"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default Wrapper;
