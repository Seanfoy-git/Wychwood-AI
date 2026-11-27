export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Shorter pull-out for tight spaces. Must be a verbatim span of `quote`. */
  pullQuote?: string;
};

// Verbatim. Never edit a client's words to make them read better.
export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We brought Sean in to help us pressure-test some complex business cases, and he quickly became a trusted part of the team. He combines deep experience with a willingness to roll up his sleeves and do the work alongside you. The clarity he brought directly shaped decisions we're still benefiting from. Highly recommend.",
    pullQuote:
      "He combines deep experience with a willingness to roll up his sleeves and do the work alongside you.",
    name: "Jimmy Douglas",
    role: "Founder & CEO",
    company: "Plug",
  },
];
