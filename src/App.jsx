
import './App.css'
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { use } from 'react';
import { useFormik } from 'formik';
import { data } from 'autoprefixer';

export default function App() {
  return (
    <div className="font-sans">
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <ContactSection />
      <Footer />
    </div>
  );
}
// ======================= Title=======================
function SectionTitle({ title }) {
  return (
    <div className="flex items-center gap-6 mb-3 relative">
            <span className="w-8 h-[2px] bg-blue-400 rotate-45 " />
            <span className="w-8 h-[2px] bg-blue-400 rotate-[135deg]  absolute bottom-20" />
            <h2 className="text-4xl font-extrabold text-[#4b7dff] mb-10">{title}</h2>
            <span className="w-8 h-[2px] bg-blue-400 rotate-45  absolute bottom-20  right-0 " />
            <span className="w-8 h-[2px] bg-blue-400 rotate-[135deg] " />
          </div>
  );
}

// ======================= Hero.jsx =======================
export function Hero() {
  return (
    <section
      className="
      
       bg-white py-16
        bg-[url('/src/assets/hero.svg')]
        bg-no-repeat bg-left md:bg-contain
      "
    >
      <div className=" mx-auto px-4 flex items-center justify-center">
        <div className="m-auto max-w-xl ">
            <img
              src="/src/assets/trush.svg"
              alt="Round Rock"
              className="h-10 w-auto m-auto"
            />
        <div className="text-row text-center">
            <button className="block mx-auto mb-4 bg-[#6D91EE] text-white px-6 py-2 rounded-full text-sm mt-20">
            Experts
          </button>
          <p className="text-5xl font-light text-gray-500 ">Lorem</p>
          <h1 className="text-7xl font-extrabold text-[#4F4F4F] mt-1">
            Lorem lorem
          </h1>
          <p className="mt-4 text-sm text-gray-500 leading-relaxed max-w-96 mx-auto">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry standard dummy text ever since the
          </p>
          <button className="mt-8 bg-blue-500 text-white px-10 py-3 rounded-full text-sm hover:bg-[#5180F6]">
            Help Me
          </button>
        </div>
        </div>
      </div>
    </section>
  );
}

// ======================= About.jsx =======================
export function About() {
  return (
    <section className="w-full py-20 ">
      <div className=" my-auto  rounded-xl h-[100vh]">
        <div className="container mx-9">
          <div className=" grid md:grid-cols-2  bg-[url('/src/assets/about.svg')]   rounded-xl bg-cover w-[90vw] ">
          <div className="md:pr-10 h-[100vh]  pl-12 pt-1 ml-12 text-start">
            <h2 className="text-white text-4xl font-extrabold my-7">
              About Us
            </h2>
            <p className="text-white/80 text-sm leading-relaxed  mb-6">
             Lorem Ipsum is simply dummy text of the printing and typesetting industry.
              Lorem Ipsum has been the 
             industrys standard dummy text ever since the 1500s, when an 
            </p>

            <div className=" z-50 rounded-xl p-2 inline-block  ">
              <img
                src="/src/assets/bags.png"
                alt="trash bags"
                className="w-80 h-52 object-cover rounded-lg"
              />
            </div>
          </div>
          <div className="md:pl-10 bg-[url('/src/assets/where.svg')] bg-cover   text-end w-[60vw] h-[100vh] rounded-xl  pl-20 pt-20  relative right-40">
          <div className="row absolute right-32 my-7 text-end">
              <h2 className="text-white text-4xl font-extrabold  text-center mb-6 ">Where</h2>
            <p className="text-white/80 text-sm leading-relaxed mb-6 w-96   ">
             Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industrys 
             standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make
              a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining 
              essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages,
               and more recently with desktop
              publishing software like Aldus PageMaker including versions of Lorem Ipsum.
            </p>
          
          <button className="bg-[#f8b93a] text-gray-900 font-semibold text-right px-10 py-3 rounded-full shadow-md flex justify-center mt-10 mb-2">
            Help Me
          </button>
          </div>
       
          </div>
        </div>
        </div>
        
      </div>
    </section>
  );
}


// ======================= Services.jsx =======================
function ServiceCard({ image, title, text }) {
  return (
    <div className="bg-white rounded-3xl overflow-hidden">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-5 text-left">
        <h3 className="text-lg font-bold mb-2 text-[#324473] ">{title}</h3>
        <p className="text-base text-gray-500 leading-relaxed text-[#324473]">{text}</p>
      </div>
    </div>
  );
}
const services = [
  { image: "/src/assets/2f88a637fba758a9dda73825ff383b42c06233e8.png", title: "Lorem ipsum", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled" },
  { image: "/src/assets/3b2cd230b51e46d3d5bb005d1e122864372c48f7.png", title: "Lorem ipsum", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled" },
  { image: "/src/assets/03a48f105c96be21672060676b836291c441e6b3.jpg", title: "Lorem ipsum", text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled" },
];

function Services() {
  return (
    <section className="w-full bg-[#f5f6fb] py-10">
      <div className="max-w-6xl mx-auto px-4">
        
        <div className="flex flex-col items-center mb-12">
            <SectionTitle title="Services" />
          </div>
        

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {services.map((item) => (
            <ServiceCard
              key={item.image}
              image={item.image}
              title={item.title}
              text={item.text}
            />
          ))}
        </div>
         <div className="flex justify-center">
          <button className="bg-[#4b7dff] text-white font-semibold px-12 py-3 rounded-full shadow-md hover:bg-[#3a68e0] transition">
            Help Me
          </button>
        </div>
      </div>
    </section>
  );
}

// ======================= Testimonials.jsx =======================
function TestimonialCard({ name, text, image }) {
  return (
    <div className="flex items-start gap-4 bg-white rounded-[40px] border border-[#d5e0ff] 
    px-5 py-4 shadow-sm text-left hover:border-[#6D91EE]">
      <img
        src={image}
        alt={name}
        className="w-20 h-20 rounded-full object-cover"
      />

      <div className="flex-1">
        <h3 className="text-[18px] font-semibold text-[#4b7dff] mb-1">
          {name}
        </h3>
        <p className="text-[14px] text-[#22366A] leading-relaxed mb-2">
          {text}
        </p>
        <div className="flex gap-1 text-[#4b7dff] text-lg">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i}>★</span>
          ))}
        </div>
      </div>
    </div>
  );
}
const testimonials = [
  {
    name: "Courtney Henry",
    image: "/src/assets/girl.png",
    text:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
  },
  {
    name: "Courtney Henry",
    image: "/src/assets/girl.png",
    text:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
  },
  {
    name: "Courtney Henry",
    image: "/src/assets/girl.png",
    text:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
  },
  {
    name: "Courtney Henry",
    image: "/src/assets/girl.png",
    text:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book",
  },
];

export function Testimonials() {
  return (
    <section className="w-full bg-[#f5f6fb] py-20">
      <div className="max-w-6xl mx-auto px-4">
         <div className="flex flex-col items-center mb-12">
            <SectionTitle title="Testimonials" />
          </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 ">
          {testimonials.map((item, index) => (
            <TestimonialCard
              key={index}
              name={item.name}
              image={item.image}
              text={item.text}
            />
          ))}
        </div>
      </div>
    </section>
  );
}


// ======================= Contact.jsx =======================



export function ContactSection() {
 let formik = useFormik({
  initialValues: {
    userName: "",
    email: "",
    phone: "",
  },
  onSubmit: async function(values){
    const options = {
      method: 'POST',
      url: ' http://upskilling-egypt.com:3001/contact',
      data:values
  }
  let {data} = await axios.request(options);
  console.log(data);
  }
 });
 console.log((formik));
 

  

  return (
    <section className="w-full bg-[#f5f6fb] py-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col items-center mb-8">
          <SectionTitle title="Contact Us" />
        </div>

        <div className="flex flex-col md:flex-row items-start justify-center gap-16">

          <form  className="w-full max-w-sm space-y-3" onSubmit={formik.handleSubmit}>
            
            <input
              type="text"
              placeholder="Name" 
              className="w-full rounded-full bg-[#CEDCFF] px-4 py-4 outline-none border placeholder:text-black"
              required
              name='userName'
              onChange={formik.handleChange}
              value={formik.values.userName}
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full rounded-full bg-[#CEDCFF] px-4 py-4 outline-none border placeholder:text-black"
              required
               name='email'
              onChange={formik.handleChange}
              value={formik.values.email}
            />

            <input
              type="tel"
              placeholder="Phone"
              className="w-full rounded-full bg-[#CEDCFF] px-4 py-4 outline-none border
               placeholder:text-black"
                name='phone'
              onChange={formik.handleChange}
              value={formik.values.phone}
            />

            <button
              type="submit"
              className="mt-2 mx-auto block px-10 py-2 rounded-full border-2 border-[#4b7dff] text-sm font-semibold transition"
            >
              Send
            </button>
          
           
          </form>
          <div className="space-y-7 my-12">
            <div className="flex items-center gap-4">
              <span className="w-7 h-7 flex items-center justify-center rounded-full bg-[#dfe7ff] text-[#4b7dff] text-base">
                <FontAwesomeIcon icon={faEnvelope} />
              </span>
              <span>upskilling.eg@gmail.com</span>
            </div>

            <div className="flex items-center gap-4">
              <span className="w-7 h-7 flex items-center justify-center rounded-full bg-[#dfe7ff] text-[#4b7dff] text-base">
                <FontAwesomeIcon icon={faPhone} />
              </span>
              <span>+20 115 403 2137</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// ======================= Contact.jsx =======================
export function Footer() {
return (
    <footer className="w-full bg-[#0C1E49] py-8">
    
    </footer>
  );

}
