import Timeline from './Timeline.jsx';
import { education, certifications, interests, contact } from '../data.js';

export default function Education() {
  return (
    <section id="formation" className="section">
      <div className="section-head">
        <h2>Formation</h2>
      </div>
      <Timeline items={education} compact />

      <div className="sub-block">
        <h3 className="sub-heading">Certifications</h3>
        <div className="pills">
          {certifications.map((cert) => (
            <span key={cert}>{cert}</span>
          ))}
        </div>
      </div>

      <div className="sub-block">
        <h3 className="sub-heading">Centres d&apos;intérêt</h3>
        <ul className="prose interests">
          {interests.map((i) => (
            <li key={i.label}>
              <strong>{i.label}</strong> : {i.value}
              {i.label === 'Création de contenu' && (
                <>
                  {' '}
                  (<a href={contact.instagram} target="_blank" rel="noopener">@itskhalidverse</a>)
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
