"use client";

import { useState } from "react";

const questions = [
  { question: "What services do you offer?", answer: "We provide Webflow template design, Shopify app development, and freelance services on Fiverr, focused on modern design and high performance. We provide Webflow template design, Shopify app development, and freelance services on Fiverr, focused on modern design and high performance." },
  { question: "Are your Webflow templates customizable?", answer: "We provide Webflow template design, Shopify app development, and freelance services on Fiverr, focused on modern design and high performance." },
  { question: "Do you develop Shopify apps for all types of stores?", answer: "We provide Webflow template design, Shopify app development, and freelance services on Fiverr, focused on modern design and high performance." },
  { question: "How does your Fiverr service work?", answer: "We provide Webflow template design, Shopify app development, and freelance services on Fiverr, focused on modern design and high performance." },
  { question: "What services do you offer?", answer: "We provide Webflow template design, Shopify app development, and freelance services on Fiverr, focused on modern design and high performance." },
  { question: "What services do you offer?", answer: "We provide Webflow template design, Shopify app development, and freelance services on Fiverr, focused on modern design and high performance." },
  { question: "What services do you offer?", answer: "We provide Webflow template design, Shopify app development, and freelance services on Fiverr, focused on modern design and high performance." },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#f3f3f1]" id="faq">
      <div className="mx-auto grid max-w-[1440px] gap-3 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[.7fr_1.3fr] lg:px-12">
        <div className="flex flex-col justify-between rounded-xl bg-white p-6 sm:p-8">
          <div>
            <p className="eyebrow inline-flex rounded-full border border-neutral-200 px-2 py-1 ">FAQ</p>
            <h2 className="mt-4 text-[clamp(1.8rem,3vw,3rem)] leading-[1.02] font-medium tracking-[-.055em]">Frequently Asked<br />Questions</h2>
          </div>
          <p className="mt-10 max-w-60 text-sm leading-6 text-neutral-500 md:mt-12 ">
            <span className="mr-10" ></span> <span className="font-bold " >We are an award winning brand design</span>  and development agency in
            world
          </p>
        </div>
        <div className="flex flex-col gap-2">
          {questions.map((item, index) => (
            <div className="faq-item rounded-xl bg-white px-5" key={`${item.question}-${index}`}>
              <button
                aria-expanded={openIndex === index}
                className="flex w-full cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-medium"
                onClick={() => setOpenIndex(index)}
                type="button"
              >
                <span><span className="mr-1">{index + 1}.</span> {item.question}</span>
                <span aria-hidden="true" className={`faq-plus ${openIndex === index ? "faq-plus-open" : ""}`}>⌄</span>
              </button>
              {openIndex === index && <p className="max-w-2xl pb-4 pr-8 text-sm leading-6 text-neutral-500">{item.answer}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
