import Reveal from './Reveal';

export default function About() {
  return (
    <section className="story-section" id="story">
      <Reveal className="wrap story-inner">
        <div className="story-heading">
          <div className="eyebrow">The Sprinto story</div>
          <h2>
            A campus need, <em>turned into a clearer flow.</em>
          </h2>
        </div>
        <div className="story-copy">
          <p>
            Sprinto is a campus printing service designed for students, by students. Its goal is to
            make printing more convenient, affordable and accessible right from campus.
          </p>
          <p>
            We created Sprinto because campus printing should not slow students down. The experience
            that inspired it came from{' '}
            <span className="story-placeholder">[add the specific problem or experience that inspired Sprinto]</span>.
            As engineering students, we saw{' '}
            <span className="story-placeholder">[add what you experienced as engineering students]</span>.
          </p>
          <p>
            Sprinto was created by{' '}
            <span className="story-placeholder">[add founder or team names]</span>. We developed the
            project by{' '}
            <span className="story-placeholder">[add how the project was planned, built and tested]</span>,
            focusing on the journey students already know: choosing a document, setting print
            preferences, reviewing the cost and collecting prints on campus.
          </p>
          <p>
            What we have created so far is a clear product story for students and a representative
            view for print shops. Verified achievements and milestones can be added here:{' '}
            <span className="story-placeholder">[add achievements]</span>.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
