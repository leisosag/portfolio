import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import Section from '@/components/ui/Section';

const projects = [
  {
    name: 'Trackly',
    url: 'https://trackly-zeta-woad.vercel.app/?demo=1',
    description:
      'A personal finance app for tracking income and expenses, setting monthly budgets, and following installments across credit card statement periods.',
    technologies: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
  },
  {
    name: 'Desk Reset',
    url: 'https://desk-reset-gold.vercel.app/',
    description:
      'A desk-break reminder app with customizable intervals and active hours for movement, hydration, and screen breaks.',
    technologies: ['React', 'JavaScript', 'Vite', 'Tailwind CSS'],
  },
];

export default function PersonalProjectsSection() {
  return (
    <Section sectionId="personal-projects" title="Personal Projects">
      <ul className="personal-projects-list" role="list">
        {projects.map(({ name, url, description, technologies }) => (
          <li key={name}>
            <article className="personal-project-card">
              <h3 className="personal-project-title">
                {url ? (
                  <a href={url} target="_blank">
                    {name}
                    <FontAwesomeIcon
                      icon={faArrowUpRightFromSquare}
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  name
                )}
              </h3>
              <p className="personal-project-description">{description}</p>
              <p className="personal-project-technologies">{technologies.join(' · ')}</p>
            </article>
          </li>
        ))}
      </ul>
    </Section>
  );
}
