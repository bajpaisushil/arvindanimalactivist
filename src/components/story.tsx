const events = (lectureViews: string) => [
  {
    year: "2014",
    text: "Watches a speech by the American activist Gary Yourofsky on YouTube. A few weeks later he is vegan.",
  },
  {
    year: "2016",
    text: "Quits his job at Amazon to speak up for animals full time.",
  },
  {
    year: "2017",
    text: "Starts making videos with Arshvani, now his wife. The first ones are in Tamil.",
  },
  {
    year: "2019",
    text: `Hosts Go Vegan, a weekly show on Sankara TV, in Tamil and in English. Lectures at M.S. Ramaiah Medical College. That lecture alone now has ${lectureViews} views on YouTube.`,
  },
  {
    year: "2020",
    text: "Milk is Murder, a clip Arshvani put together, reaches close to 30 million views across platforms by their count.",
  },
  {
    year: "2022 to 2024",
    text: "Tours colleges across India: IIT Madras, NIT Trichy, NIT Surathkal, Christ University, Fergusson College, COEP, FTII, NIE Mysuru, ICFAI Dehradun and more. The last tour had 25 lectures.",
  },
  {
    year: "2025",
    text: "Publishes the Ultimate Guide to Veganism in India. Then he offers his critics between ₹50,000 and ₹10 lakh each to come and debate him on camera.",
  },
  {
    year: "2026",
    text: "Steps back in February to rest after nine years without a break. Returns later in the year at his own pace, and helps younger activists get started.",
  },
];

export function Story({
  subscribers,
  lectureViews,
}: {
  subscribers: string;
  lectureViews: string;
}) {
  return (
    <section
      id="story"
      aria-labelledby="story-title"
      className="wrap grid grid-cols-1 gap-x-16 gap-y-12 py-20 sm:py-32 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]"
    >
      <div className="self-start lg:sticky lg:top-28">
        <h2 id="story-title" className="display text-6xl sm:text-8xl">
          Two people make all of this
        </h2>
        <p className="mt-6 max-w-lg text-xl leading-snug">
          Arvind Kannan is from Tamil Nadu. His wife Arshvani is from Malaysia.
          They have no crew. {subscribers} people now follow them on YouTube
          alone.
        </p>
        <figure className="mt-10 max-w-lg">
          <blockquote className="text-2xl leading-tight font-bold sm:text-3xl">
            &ldquo;I hoped someone like Gary would come to India and make the
            masses realise the evil they were doing. In the end, I understood
            that I had to be that person.&rdquo;
          </blockquote>
          <figcaption className="mt-3 text-hide-soft">
            Arvind in{" "}
            <a
              href="https://www.dtnext.in/lifestyle/culture/going-vegan-for-animal-rights?TId=112139"
              className="underline underline-offset-4"
            >
              DT Next
            </a>
            , October 2017
          </figcaption>
        </figure>
      </div>

      <ol>
        {events(lectureViews).map((event) => (
          <li
            key={event.year}
            className="grid gap-x-8 gap-y-1 border-t-2 border-hide py-6 sm:grid-cols-[8.5rem_1fr] sm:py-7"
          >
            <span className="display text-4xl sm:text-5xl">{event.year}</span>
            <p className="max-w-lg text-xl leading-snug">{event.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
