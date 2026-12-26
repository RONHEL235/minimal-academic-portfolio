
export default function Home() {
  return (
    <div className="space-y-20">
      {/* HERO */}
      <section className="flex flex-col md:flex-row gap-8">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-neutral-700 dark:text-neutral-200">
            Ronee Helepi
          </h1>
          <p className="mt-4 max-w-2xl text-neutral-700 dark:text-neutral-400">
            Exploring the space between literature, research, and journalism,
            guided by software engineering principles that give shape to
            ideas and clarity to thought, letting structure and curiosity
            lead the way.
          </p>
        </div>
        <figure className="w-36 shrink-0">
          <div className="w-36 h-36 overflow-hidden border border-neutral-300 dark:border-neutral-700">
            <img
              src="/projects/I am competing with myself to be the best.png"
              alt="My profile picture"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="mt-2 text-xs italic text-left text-neutral-500 dark:text-neutral-400">
            Figure 1: Daily Motto
          </figcaption>
        </figure>
      </section>

      <div className="border-t border-neutral-300 dark:border-neutral-700" />

      {/* APPROACH */}
      <section>
        <h2 className="text-xl font-semibold text-neutral-700 dark:text-neutral-200">
          My Approach
        </h2>
        <p className="mt-4 max-w-2xl text-neutral-700 dark:text-neutral-400">
          I’m drawn to simple forms, thoughtful spaces, and the kind of
          work that unfolds slowly and with purpose. My value lies in
          intention and finding meaning in what is left unsaid as much
          as in what is shown.
        </p>
      </section>

      <div className="border-t border-neutral-300 dark:border-neutral-700" />

      {/* CORE FOCUS */}
      <section>
        <h2 className="font-medium text-neutral-700 dark:text-neutral-200">
          Core Focus Areas
        </h2>
        <ul className="space-y-8 mt-4 max-w-2xl text-neutral-700 dark:text-neutral-400">
          {[
            [
              "Digital Tools & Development",
              "Creating minimal Software systems and applications where ideas can take shape and flow.",
            ],
            [
              "Research & Synthesis",
              "Tracing arguments, uncovering gaps, and weaving connections across disciplines.",
            ],
            [
              "Journalism & Essays",
              "Writing with clarity and care, letting nuance and meaning emerge naturally.",
            ],
          ].map(([title, desc]) => (
            <li key={title}>
              <div className="mt-4 max-w-2xl font-medium text-neutral-700 dark:text-neutral-400">
                {title}
              </div>
              <p className="mt-2 max-w-2xl text-neutral-700 dark:text-neutral-400">
                {desc}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="border-t border-neutral-300 dark:border-neutral-700" />

      {/* RECENT ACTIVITY */}
      <section>
        <h2 className="font-medium text-neutral-700 dark:text-neutral-200">
          Recent Activity
        </h2>
        <ul className="space-y-6 mt-4 max-w-2xl text-neutral-700 dark:text-neutral-400">
          {[
            {
              title:
                "BSc IT (Software Engineering) Graduand: Exploring software engineering, backend development, and the design of intelligent systems",
              status: "Completed: Mom is happy now.",
            },
            {
              title: "Reading: White Teeth by Zadie Smith",
              status: "Completed: She is funny.",
            },
            {
              title: "Writing: Short-form reflections and essays.",
              status: "Ongoing: 'Dear Diary'",
            },
            {
              title:
                "Studying: How language shapes understanding, how technology influences human interaction, and how software systems transform ideas into practical solutions.",
              status: "In Progress: Life-Long Learning.",
            },
            {
              title:
                "Drivers License: Code 10",
              status: "Completed: My test instructor was so strict and mean :/",
            }
          ].map((activity, i) => (
            <li key={i}>
              <div className="mt-4 max-w-2xl font-medium text-neutral-700 dark:text-neutral-400">
                {activity.title}
              </div>
              <div className="mt-2 text-sm text-neutral-500 dark:text-neutral-500">
                {activity.status}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
