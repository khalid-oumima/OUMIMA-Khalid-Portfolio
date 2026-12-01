import photo from '../assets/khalid-photo.jpg';

const readouts = [
  { value: '1 470', label: 'profils RH analysés' },
  { value: '3', label: 'pages de dashboard Power BI' },
  { value: '2', label: 'certifications data (IBM, Microsoft)' },
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <div className="hero-photo">
          <img src={photo} alt="Portrait de Khalid Oumima" width="104" height="104" />
        </div>
        <p className="eyebrow-plain">Khalid Oumima — Le Puy-en-Velay, France</p>
        <h1 className="hero-title">
          De la donnée brute au tableau de bord décisionnel.
        </h1>
        <p className="hero-sub">
          Étudiant en BUT MMI (parcours Développement web) à l&apos;Université Clermont Auvergne,
          certifié IBM Data Analyst et Microsoft PL-300. Je maîtrise SQL, Python, Excel et Power BI
          pour analyser les données et concevoir des tableaux de bord. Je recherche une alternance
          de 12 mois dès septembre 2027, ou un stage de 3 mois à partir du 12 avril 2027, en Data
          Analyst / Data Scientist.
        </p>
        <div className="hero-actions">
          <a href="#projets" className="btn btn-primary">
            Voir les projets
          </a>
          <a href="mailto:oumima.khalid.24@gmail.com" className="btn btn-ghost">
            Écrire un mail
          </a>
        </div>
        <div className="readouts">
          {readouts.map((r) => (
            <div className="readout" key={r.label}>
              <span className="readout-value">{r.value}</span>
              <span className="readout-label">{r.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
