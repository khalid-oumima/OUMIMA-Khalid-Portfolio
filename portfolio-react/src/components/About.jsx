import { languages, softSkills } from '../data.js';

export default function About() {
  return (
    <section id="apropos" className="section">
      <div className="section-head">
        <h2>Profil</h2>
      </div>
      <div className="section-body prose">
        <p>
          Étudiant à l&apos;Université Clermont Auvergne, site du Puy-en-Velay, en BUT MMI (parcours
          Développement web) et certifié IBM Data Analyst, je recherche une alternance de 12 mois
          dès septembre 2027 ou un stage de 3 mois à partir du 12 avril 2027 en Data Analyst / Data
          Scientist.
        </p>
        <p>
          Je maîtrise SQL, Python, Excel et Power BI pour analyser les données et concevoir des
          tableaux de bord décisionnels. Mon parcours — systèmes &amp; réseaux, ingénierie, puis
          développement web — me permet de comprendre la donnée de sa source jusqu&apos;à sa
          restitution.
        </p>
      </div>
      <div className="lang-row">
        {languages.map((lang) => (
          <div className="lang-chip" key={lang.name}>
            <span>{lang.name}</span>
            <span className="lang-level">{lang.level}</span>
          </div>
        ))}
      </div>
      <div className="sub-block">
        <h3 className="sub-heading">Savoir-être</h3>
        <div className="pills">
          {softSkills.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
