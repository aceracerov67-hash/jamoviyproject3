import React, { useState, useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import backraund from "./img/backraund.png";
import moc from "./img/moc.png";
import image from "./img/image.png";
import img from "./img/img.png";
import imgs from "./img/imgs.png";
import Cart1 from "./img/cart1.svg";
import Cart2 from "./img/cart2.svg";
import Cart3 from "./img/cart3.svg";
import AOS from "aos";
import "aos/dist/aos.css";

function Hero() {
  const [email, setEmail] = useState("");
  const swiperRef = useRef(null);

  const BOT_TOKEN = "8559717239:AAFi8a_mqmJMbKqNp70XyQ2_AEdI9jQfRJ8";
  const CHAT_ID = "7726006989";

  const slides = [
    { id: 1, image: Cart1, title: "Premium Quality", description: "High quality products for your team" },
    { id: 2, image: Cart2, title: "Fast Delivery", description: "Quick shipping worldwide" },
    { id: 3, image: Cart3, title: "24/7 Support", description: "Round-the-clock customer service" },
  ];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;

    const message = encodeURIComponent(`New email from Hero form: ${email}`);

    try {
      const res = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${message}`
      );
      const data = await res.json();
      if (data.ok) {
        alert("✅ Email yuborildi");
        setEmail("");
      } else {
        alert("❌ yuborilmadi!");
      }
    } catch (err) {
      console.error(err);
      alert("❌ Error!");
    }
  };

  return (
    <div className="container mx-auto">
      {/* Hero Section */}
      <section className="w-full overflow-hidden">
        <div
          className="h-screen bg-cover bg-center relative pt-16"
          style={{ backgroundImage: `url(${backraund})` }}
        >
          <div
            className="flex flex-col items-start justify-center h-full p-6 sm:p-10 lg:p-20 max-w-full lg:max-w-2xl"
            data-aos="fade-up"
          >
            <h1 className="text-[#F5F5F5] font-bold font-['Lexend_Deca'] text-2xl sm:text-3xl lg:text-[50px] leading-snug sm:leading-normal lg:leading-[64px] mb-4 tracking-[0%]">
              Instant collaboration for remote teams
            </h1>
            <p className="text-[#F5F5F5] font-normal font-['Lexend_Deca'] text-sm sm:text-base lg:text-[18px] leading-[22px] sm:leading-6 lg:leading-[27px] mb-6 tracking-[0%]">
              All-in-one place for your remote team to chat, collaborate and track project progress.
            </p>

            <form
              onSubmit={handleSubmit}
              className="flex flex-col sm:flex-row gap-3 w-full"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              <input
                type="text"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 p-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button
                type="submit"
                className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-300"
              >
                Get Early Access
              </button>
            </form>
          </div>
        </div>

        {/* Feature Sections */}
        <article className="bg-white p-6 sm:p-10 lg:p-20" data-aos="fade-right">
          <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-20">
            <div className="flex-1" data-aos="fade-up" data-aos-delay="100">
              <h2 className="text-[#232340E5] font-bold text-2xl sm:text-3xl lg:text-[36px] mb-4">
                Chats for your distributed teams
              </h2>
              <p className="text-[#232340E5] text-base sm:text-lg lg:text-[20px] mb-4">
                Team combines the immediacy of real-time chat with an email threading model. With Team, you can catch up on important conversations while ignoring irrelevant ones.
              </p>
              <a href="#" className="text-blue-600 font-semibold hover:underline">Learn more</a>
            </div>
            <div className="flex-1" data-aos="zoom-in" data-aos-delay="200">
              <img src={moc} alt="Mockup" className="w-full max-w-md" />
            </div>
          </div>
        </article>

        <main className="bg-gray-50 p-6 sm:p-10 lg:p-20">
          <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-16">
            <div className="flex-1" data-aos="fade-right">
              <img src={image} alt="Illustration" className="w-full max-w-md" />
            </div>
            <div className="flex-1" data-aos="fade-left" data-aos-delay="150">
              <h3 className="text-[#232340E5] font-bold text-2xl sm:text-3xl lg:text-[36px] mb-4">
                Chats for your distributed teams
              </h3>
              <p className="text-[#232340E5] text-base sm:text-lg lg:text-[20px] mb-4">
                Team combines the immediacy of real-time chat with an email threading model. With Team, you can catch up on important conversations while ignoring irrelevant ones.
              </p>
              <a href="#" className="text-blue-600 font-semibold hover:underline">Learn more</a>
            </div>
          </div>
        </main>

        {/* Slider Section */}
        <section className="py-16 bg-white" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#232340E5]">
            Our Features
          </h2>

          <Swiper
            ref={swiperRef}
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            loop={true}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-12"
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="bg-gray-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-6 p-4 bg-blue-50 rounded-full">
                      <img src={slide.image} alt={slide.title} className="w-16 h-16 object-contain" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-[#232340E5]">{slide.title}</h3>
                    <p className="text-gray-600 mb-6">{slide.description}</p>
                    <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                      Learn More →
                    </button>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom navigation buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => swiperRef.current?.swiper.slidePrev()}
              className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors"
              aria-label="Previous slide"
            >
              ←
            </button>
            <button
              onClick={() => swiperRef.current?.swiper.slideNext()}
              className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700 transition-colors"
              aria-label="Next slide"
            >
              →
            </button>
          </div>
        </section>
      </section>
    </div>
  );
}

export default Hero;
