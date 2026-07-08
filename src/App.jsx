import './App.css'

const METRICS = [
  { label: 'macro_auc_roc', value: '0.977', source: 'Brain Tumor Classification' },
  { label: 'test_accuracy', value: '88.6%', source: 'Brain Tumor Classification' },
  { label: 'mcc_score', value: '0.846', source: 'Brain Tumor Classification' },
  { label: 'precision', value: '90%', source: 'Sentiment Analysis' },
  { label: 'val_accuracy', value: '80%', source: 'Heart Failure Prediction' },
]

const PROJECTS = [
  {
    title: 'AI Chatbot',
    dates: 'June 2026 – Present',
    stack: ['Python', 'LangChain', 'Groq', 'Google Gemini', 'ChromaDB', 'DuckDuckGo'],
    link: 'https://github.com/devansh-durgapal',
    bullets: [
      'Built an AI-powered chatbot that classifies each user query and routes it to either web search or direct model answering.',
      'Integrated Groq and Google Gemini model chains with DuckDuckGo search to handle both current-event and general knowledge queries.',
      'Added an experimental memory branch using ChromaDB to store and retrieve prior conversations for more context-aware responses.',
    ],
  },
  {
    title: 'Brain Tumor Classification',
    dates: 'April 2026 – May 2026',
    stack: ['TensorFlow', 'Keras', 'Scikit-learn'],
    link: 'https://github.com/devansh-durgapal',
    bullets: [
      'Trained a 4-class CNN on 3,264 brain MRI images using activations and GlobalAveragePooling.',
      'Achieved Macro AUC-ROC of 0.977 and 88.6% test accuracy on 863 held-out samples.',
      'Designed a multi-layer CNN with GELU activations and BatchNormalization, attaining a Matthews Correlation Coefficient of 0.846.',
    ],
  },
  {
    title: 'Sentiment Analysis Model',
    dates: 'Feb. 2026 – Mar. 2026',
    stack: ['TensorFlow', 'Keras'],
    link: 'https://github.com/devansh-durgapal',
    bullets: [
      'Developed a deep learning model for Twitter sentiment analysis, attaining 90% precision using early stopping to refine generalization.',
      'Trained with Adam optimizer and categorical cross-entropy over 8 epochs (batch size 128); training accuracy reached 91.2% by epoch 12.',
      'Implemented text preprocessing with Keras Tokenizer, word embeddings, dropout regularization, and adaptive learning rate scheduling.',
    ],
  },
  {
    title: 'Heart Failure Prediction Model',
    dates: 'Jan. 2026 – Feb. 2026',
    stack: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn'],
    link: 'https://github.com/devansh-durgapal',
    bullets: [
      'Built a binary classification neural network to predict heart failure mortality from 12 clinical features.',
      'Compared multiple architectures with dropout regularization, feature scaling, and EDA-driven feature analysis.',
      'Achieved 80% test accuracy on a dataset of 299 patient records.',
    ],
  },
]

const SKILLS = [
  { group: 'Languages', items: ['Java', 'Python', 'C', 'C++'] },
  { group: 'Frameworks', items: ['Django', 'FastAPI', 'LangChain', 'LangGraph'] },
  { group: 'Developer Tools', items: ['Git', 'Hugging Face', 'VS Code', 'Visual Studio', 'PyCharm', 'IntelliJ', 'Linux'] },
  { group: 'Libraries', items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'TensorFlow', 'Scikit-learn', 'Keras'] },
]

const EDUCATION = [
  {
    school: 'Govind Ballabh Pant Institute of Engineering and Technology',
    place: 'Ghurdauri, Pauri',
    detail: 'Computer Science, Bachelor of Technology',
    dates: 'Aug. 2023 – Present',
  },
  {
    school: 'Aryaman Vikram Birla Institute of Learning',
    place: 'Haldwani, Nainital',
    detail: 'PCM, XII',
    dates: 'March 2021 – June 2022',
  },
]

const ACHIEVEMENTS = [
  {
    title: 'NASA International Space Apps Challenge',
    detail: 'Led a 4-member team to build a weather prediction model using NASA\u2019s EONET satellite dataset.',
  },
  {
    title: 'Smart India Hackathon',
    detail: 'Competed as part of a 6-member team; developed a web application that predicts carbon emissions from coal mines using machine learning.',
  },
  {
    title: '100+ Problems Solved',
    detail: 'Across LeetCode, TensorTonic, and GeeksforGeeks, focusing on data structures, algorithms, and dynamic programming.',
  },
]

function SectionLabel({ index, children }) {
  return (
    <div className="section-label">
      <span className="section-label__index">{index}</span>
      <span className="section-label__text">{children}</span>
    </div>
  )
}

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero__top">
          <p className="hero__eyebrow">// resume.json</p>
          <a className="hero__resume-link" href="#projects">view_projects()</a>
        </div>
        <h1 className="hero__name">Devansh Durgapal</h1>
        <p className="hero__title">Computer Science student — building applied ML &amp; LLM systems</p>
        <ul className="hero__contact">
          <li>
            <a href="tel:9458358889">9458358889</a>
          </li>
          <li>
            <a href="mailto:devanshdurgapal18@gmail.com">devanshdurgapal18@gmail.com</a>
          </li>
          <li>
            <a href="https://github.com/devansh-durgapal" target="_blank" rel="noreferrer">
              github.com/devansh-durgapal
            </a>
          </li>
          <li className="hero__contact-static">LinkedIn</li>
        </ul>
      </header>

      <section className="eval-log" aria-label="Model results summary">
        <div className="eval-log__header">
          <span className="eval-log__dot" aria-hidden="true" />
          eval_summary.log
        </div>
        <div className="eval-log__body">
          {METRICS.map((m) => (
            <div className="eval-log__row" key={m.label}>
              <span className="eval-log__label">{m.label}</span>
              <span className="eval-log__leader" aria-hidden="true" />
              <span className="eval-log__value">{m.value}</span>
              <span className="eval-log__source">{m.source}</span>
            </div>
          ))}
        </div>
      </section>

      <main>
        <section id="projects" className="section">
          <SectionLabel index="01">Projects</SectionLabel>
          <div className="projects">
            {PROJECTS.map((p) => (
              <article className="project-card" key={p.title}>
                <div className="project-card__head">
                  <h3>{p.title}</h3>
                  <span className="project-card__dates">{p.dates}</span>
                </div>
                <div className="project-card__stack">
                  {p.stack.map((s) => (
                    <span className="chip" key={s}>{s}</span>
                  ))}
                </div>
                <ul className="project-card__bullets">
                  {p.bullets.map((b, i) => (
                    <li key={i}>{b}</li>
                  ))}
                </ul>
                <a className="project-card__link" href={p.link} target="_blank" rel="noreferrer">
                  view repo &rarr;
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <SectionLabel index="02">Education</SectionLabel>
          <div className="education">
            {EDUCATION.map((e) => (
              <div className="education__row" key={e.school}>
                <div>
                  <h3>{e.school}</h3>
                  <p className="education__detail">{e.detail}</p>
                  <p className="education__place">{e.place}</p>
                </div>
                <span className="education__dates">{e.dates}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="section">
          <SectionLabel index="03">Technical Skills</SectionLabel>
          <div className="skills">
            {SKILLS.map((s) => (
              <div className="skills__group" key={s.group}>
                <h4>{s.group}</h4>
                <div className="skills__chips">
                  {s.items.map((i) => (
                    <span className="chip chip--outline" key={i}>{i}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="achievements" className="section">
          <SectionLabel index="04">Achievements</SectionLabel>
          <div className="achievements">
            {ACHIEVEMENTS.map((a) => (
              <div className="achievements__row" key={a.title}>
                <h3>{a.title}</h3>
                <p>{a.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>Devansh Durgapal — built with React &amp; a lot of GPU hours.</p>
      </footer>
    </div>
  )
}
