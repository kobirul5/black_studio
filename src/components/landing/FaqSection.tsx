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
  return (
    <section className="bg-[#f3f3f1]" id="faq">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[.7fr_1.3fr] lg:px-12">
        <div>
          <p className="eyebrow">FAQ</p>
          <h2 className="display-heading mt-4">Frequently Asked<br />Questions</h2>
        </div>
        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {questions.map((item, index) => (
            <details className="faq-item group" key={item.question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-medium marker:hidden sm:py-6 [&::-webkit-details-marker]:hidden">
                <span><span className="mr-1">{index + 1}.</span> {item.question}</span>
                <span aria-hidden="true" className="faq-plus">+</span>
              </summary>
              <p className="max-w-2xl pb-6 pl-9 text-sm leading-6 text-neutral-500">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
