const questions = [
  { question: "What kind of projects do you work on?", answer: "We partner on brand identities, websites, digital products, and campaigns. If the challenge is interesting and the people are kind, we are happy to talk." },
  { question: "How does a project usually start?", answer: "Usually with a conversation. We learn about your goals, audience, and constraints, then shape a clear scope and plan together." },
  { question: "Who will I work with?", answer: "You work directly with the small senior team shaping the work, with specialists joining when a project needs their craft." },
  { question: "Do you work with teams outside your city?", answer: "Yes. We collaborate remotely with teams across time zones and make room for in-person sessions when they add value." },
  { question: "What does a project cost?", answer: "Every project is different. Once we understand the scope and timing, we share a clear proposal before work begins." },
];

export default function FaqSection() {
  return (
    <section className="bg-[#f3f3f1]" id="faq">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[.7fr_1.3fr] lg:px-12">
        <div>
          <p className="eyebrow">A few useful things</p>
          <h2 className="display-heading mt-4">Frequently asked<br />questions.</h2>
          <p className="mt-5 max-w-xs text-sm leading-6 text-neutral-500">Still curious? We&apos;re always happy to have a conversation.</p>
          <a className="text-link mt-6" href="#contact">Ask us directly <span aria-hidden="true">↗</span></a>
        </div>
        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {questions.map((item, index) => (
            <details className="faq-item group" key={item.question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-sm font-medium marker:hidden sm:py-6 [&::-webkit-details-marker]:hidden">
                <span><span className="mr-4 font-mono text-[10px] text-neutral-400">0{index + 1}</span>{item.question}</span>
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
