const projectsData = [
  {
    id: 1,
    title: "Régulation PID & Supervision d'un Four Électrique",
    subtitle: "Laboratoire LA2I — Polytechnique Sousse (TIA Portal & SIMATIC HMI)",
    category: "Régulation & Contrôle",
    technologies: ["Siemens S7-1200", "TIA Portal", "PID_Compact", "SIMATIC HMI", "WinCC", "Régulation Thermique"],
    description:
      "Conception, paramétrage et supervision d'une boucle de régulation de température en temps réel pour un four électrique industriel via un automate Siemens CPU 1215C et un pupitre opérateur SIMATIC HMI.",
    context:
      "Les procédés thermiques industriels présentent une forte inertie et exigent un maintien précis de la température de consigne tout en garantissant la sécurité matérielle de l'installation.",
    solution:
      "Implémentation d'un bloc régulateur PID_Compact dans un bloc d'interruption cyclique (OB30) sous TIA Portal avec mise à l'échelle des entrées analogiques, couplée à une interface IHM ergonomique permettant le pilotage, le suivi des courbes de tendance et la gestion des alarmes.",
    features: [
      "Régulation en boucle fermée via bloc technologique PID_Compact (OB30)",
      "Acquisition et traitement analogique de la température mesurée et de la consigne",
      "Interface opérateur SIMATIC HMI : vues Commande, Courbes en temps réel et Alarmes",
      "Gestion des modes de fonctionnement (Auto/Manuel) et sécurités thermiques"
    ],
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=900",
    gallery: [
      {
        url: "assets/projects/regulation/hmi_four_electrique.jpg",
        caption: "Interface de supervision SIMATIC HMI — Pilotage d'un Four Électrique (Laboratoire LA2I, Polytechnique Sousse)"
      },
      {
        url: "assets/projects/regulation/tia_portal_pid_compact.jpg",
        caption: "Configuration et monitoring en ligne du bloc régulateur PID_Compact sous Siemens TIA Portal (CPU 1215C)"
      }
    ]
  },
  {
    id: 2,
    title: "HydroSol — Station de Pompage et d'Irrigation Solaire Autonome",
    subtitle: "Projet IoT & Énergies Renouvelables — Polytechnique Sousse",
    category: "IoT & Énergies Renouvelables",
    technologies: ["ESP32", "IoT", "Firebase", "Énergie Solaire PV", "Capteur DHT11", "Application Android"],
    description:
      "Conception et réalisation d'une station intelligente de pompage et d'irrigation alimentée par énergie solaire photovoltaïque, pilotée par ESP32 avec tableau de bord web et application Android synchronisés via Firebase.",
    context:
      "L'optimisation de la ressource hydrique et l'autonomie énergétique en agriculture nécessitent des systèmes capables d'adapter l'arrosage aux paramètres climatiques réels sans dépendance au réseau électrique.",
    solution:
      "Développement d'une architecture complète associant un panneau solaire 6V, un chargeur TP4056, une batterie Li-ion et un ESP32 acquérant l'humidité du sol, le niveau d'eau et le DHT11, avec commande automatisée par hystérésis et supervision cloud temps réel.",
    features: [
      "Alimentation autonome par module solaire photovoltaïque et stockage Li-ion",
      "Acquisition temps réel : humidité du sol (FC-28), niveau d'eau et climat air (DHT11)",
      "Supervision à distance via Dashboard Web HydroSol, Application Android et Firebase RTDB",
      "Protections intégrées : sécurité marche à sec, durée maximale et perte de liaison Wi-Fi"
    ],
    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=900",
    gallery: [
      {
        url: "assets/projects/hydrosol/prototype_hydrosol.jpg",
        caption: "Prototype expérimental HydroSol : panneau solaire, capteur DHT11, réservoir de pompage et parcelle irriguée"
      }
    ],
    reportUrl: "assets/rapports/rapport_projet_hydrosol.pdf",
    reportLabel: "Consulter le Rapport HydroSol (PDF)"
  },
  {
    id: 3,
    title: "Réseau Multi-Nœuds Bus CAN sur ESP32",
    subtitle: "Communication Industrielle Embarquée — Acquisition & Affichage Temps Réel",
    category: "Systèmes Embarqués",
    technologies: ["ESP32", "MCP2515", "Bus CAN", "Capteur DHT22", "Capteur Ultrason", "Afficheur 7 Segments", "LCD I2C"],
    description:
      "Mise en œuvre d'un bus de terrain industriel CAN à 500 kbit/s entre nœuds ESP32 équipés de contrôleurs MCP2515/TJA1050 pour la télémétrie environnementale et la détection d'obstacles.",
    context:
      "Dans les architectures automobiles et industrielles, le protocole CAN garantit une transmission différentielle déterministe, fiable et immunisée contre les perturbations électromagnétiques entre calculateurs.",
    solution:
      "Déploiement d'un réseau multi-nœuds : le Nœud Émetteur (ID 0x100) acquiert la température, l'humidité et la distance d'obstacle et diffuse des trames CAN de 5 octets ; le Nœud Récepteur décode les données et pilote un écran LCD 16x2 I2C ainsi qu'un afficheur 7 segments TM1637.",
    features: [
      "Communication différentielle robuste à 500 kbit/s via modules SPI/CAN MCP2515",
      "Nœud émetteur (ID 0x100) : mesure température/humidité et télémétrie ultrason HC-SR04",
      "Nœud récepteur : filtrage des trames et affichage alterné sur 7 segments et LCD I2C",
      "Extension expérimentale à un réseau multi-émetteurs (4 nœuds) avec arbitrage d'identifiants"
    ],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=900",
    reportUrl: "assets/rapports/rapport_projet_bus_can.pdf",
    reportLabel: "Consulter le Compte Rendu Bus CAN (PDF)"
  },
  {
    id: 4,
    title: "Robot Autonome TurtleBot3 sous ROS 2 Humble",
    subtitle: "Navigation Autonome, Traitement LiDAR & Simulation Gazebo",
    category: "Robotique",
    technologies: ["ROS 2 Humble", "Python", "Ubuntu Linux", "Gazebo", "LaserScan LiDAR", "ament_python"],
    description:
      "Développement d'un package ROS 2 complet (tp_turtlebot) en Python permettant la navigation autonome d'un robot mobile TurtleBot3 en simulation sous Gazebo.",
    context:
      "La robotique mobile autonome repose sur une architecture distribuée de nœuds communicants capables de fusionner les données capteurs (LiDAR 360°) pour planifier des trajectoires sans collision.",
    solution:
      "Création de nœuds ROS 2 modulaires (relay, circle, carre, stop_obstacle, mur) exploitant les topics /cmd_vel et /scan pour exécuter des trajectoires géométriques, éviter des obstacles et suivre un mur par correction proportionnelle.",
    features: [
      "Architecture modulaire ament_python compilée avec colcon sous Ubuntu",
      "Génération de trajectoires autonomes (cercle, carré) via contrôle en vitesse (/cmd_vel)",
      "Analyse des données LaserScan (/scan, 360 rayons) avec filtrage math.isfinite() pour l'anti-collision",
      "Algorithme de suivi de mur (Wall Following) avec régulation proportionnelle de la vitesse angulaire"
    ],
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=900",
    reportUrl: "assets/rapports/rapport_projet_ros2.pdf",
    reportLabel: "Consulter le Compte Rendu ROS 2 (PDF)"
  }
];

const experienceData = [
  {
    id: 1,
    company: "LEONI Wiring Systems Tunisia",
    role: "Stage Technicien en Automatisme et Supervision",
    date: "Juin 2026",
    location: "Tunisie",
    description:
      "Automatisation d'un poste de raccourcissement de câbles (axe électrique et vérin de coupe), programmation d'un automate Siemens S7-1200 sous TIA Portal à partir de GRAFCET et supervision via IHM Siemens TP700 Comfort.",
    missions: [
      "Automatisation d'un poste de raccourcissement de câbles (axe électrique et vérin pneumatique de coupe).",
      "Programmation d'un automate Siemens S7-1200 sous TIA Portal à partir de la modélisation GRAFCET.",
      "Supervision et suivi opérateur via une IHM Siemens TP700 Comfort (WinCC)."
    ],
    keywords: ["S7-1200", "TIA Portal", "GRAFCET", "IHM TP700 Comfort", "Vérin pneumatique", "Axe électrique"],
    reportUrl: "assets/rapports/rapport_stage_leoni.pdf"
  },
  {
    id: 2,
    company: "RRTI",
    role: "Stage Technicien en Automatisme et Supervision",
    date: "Août 2025",
    location: "Sousse, Tunisie",
    description:
      "Automatisation et supervision d'une machine de découpe de tôles avec système encodeur et compteur électrique piloté par API, développement IHM et schémas électriques.",
    missions: [
      "Automatisation et supervision d'une machine de découpe de tôles.",
      "Automatisation d'un système encodeur et compteur électrique via un automate programmable (API/PLC).",
      "Développement et maintenance de systèmes IHM, conception et interprétation de schémas électriques."
    ],
    keywords: ["PLC / API", "IHM", "Encodeur", "Compteur", "Schémas électriques"],
    reportUrl: "assets/rapports/rapport_stage_rrti.pdf"
  },
  {
    id: 3,
    company: "SANCELLA",
    role: "Stage PFE en Automatisme Industriel",
    date: "Janvier 2024 – Juin 2024",
    location: "Monastir, Tunisie",
    description:
      "Migration d'un automate Siemens S5 vers un automate Siemens S7 sur une ligne de production de produits hygiéniques et papier ménager, et conception d'armoires électriques sous EPLAN P8.",
    missions: [
      "Migration d'un automate Siemens S5 vers un automate Siemens S7.",
      "Conception et interprétation de schémas électriques sous EPLAN Electrical P8.",
      "Étude et conception d'armoire électrique industrielle."
    ],
    keywords: ["Migration PLC S5/S7", "EPLAN Electrical P8", "Conception d'armoire électrique"],
    reportUrl: "assets/rapports/rapport_stage_sancella.pdf"
  },
  {
    id: 4,
    company: "CHO COMPANY",
    role: "Stage Technicien en Automatisme et Maintenance Industrielle",
    date: "Janvier 2023",
    location: "Sfax, Tunisie",
    description:
      "Maintenance des machines et automates sur les lignes de production d'huile en bouteille et résolution d'un problème de programmation API dans un système automatisé de dépilage de bouteilles.",
    missions: [
      "Identification et résolution d'un problème de programmation API dans un système automatisé de dépilage de bouteilles.",
      "Mise en œuvre de solutions intelligentes de mesure et de contrôle par capteurs photoélectriques.",
      "Maintenance des machines et automates de la chaîne de conditionnement."
    ],
    keywords: ["Automatisation industrielle", "Capteur photoélectrique", "Maintenance API"],
    reportUrl: "assets/rapports/rapport_stage_cho.pdf"
  },
  {
    id: 5,
    company: "SIDILEC INTERNATIONAL",
    role: "Stage d'Initiation en Génie Électrique",
    date: "Janvier 2022",
    location: "Sfax, Tunisie",
    description:
      "Découverte de la production de câbles électriques pour l'industrie et l'automobile, inspection et tests de systèmes et machines industriels.",
    missions: [
      "Suivi de la production de câbles électriques pour l'industrie et l'automobile.",
      "Inspection, vérification de sécurité électrique et diagnostics sur systèmes et machines industriels."
    ],
    keywords: ["Test de câbles", "Vérification de sécurité électrique", "Diagnostics électriques"]
  }
];

let activeCategory = "Tous";
let activeGalleryIdx = 0;

function renderFilters() {
  const categories = ["Tous", ...new Set(projectsData.map(p => p.category))];
  const container = document.getElementById("project-filters");
  container.innerHTML = categories
    .map(
      cat => `
      <button
        onclick="setCategory('${cat.replace(/'/g, "\\'")}')"
        class="px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
          activeCategory === cat
            ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/25"
            : "glass-panel text-brand-textMuted hover:text-white hover:border-brand-primary/50"
        }"
      >
        ${cat}
      </button>`
    )
    .join("");
}

function setCategory(cat) {
  activeCategory = cat;
  renderFilters();
  renderProjects();
}

function renderProjects() {
  const list = activeCategory === "Tous" ? projectsData : projectsData.filter(p => p.category === activeCategory);
  const grid = document.getElementById("projects-grid");

  grid.innerHTML = list
    .map(
      p => `
      <div class="glass-panel rounded-2xl overflow-hidden group flex flex-col justify-between border border-white/10 hover:border-brand-primary/40 transition-all">
        <div>
          <div class="relative h-64 overflow-hidden bg-brand-bg">
            <div class="absolute inset-0 bg-gradient-to-t from-brand-bg via-transparent to-transparent opacity-60 z-10"></div>
            <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
            ${
              p.gallery && p.gallery.length > 0
                ? `<span class="absolute top-4 right-4 z-20 bg-brand-bg/85 backdrop-blur-md border border-white/15 px-3 py-1 rounded-full text-xs font-medium text-white flex items-center gap-1.5">
                    <i data-lucide="image" class="w-3.5 h-3.5 text-brand-accent"></i> ${p.gallery.length > 1 ? p.gallery.length + " Captures Réelles" : "Photo Prototype"}
                  </span>`
                : ""
            }
          </div>

          <div class="p-8 pb-4">
            <span class="text-brand-accent text-xs font-bold tracking-wider uppercase mb-2 block">${p.category}</span>
            <h3 class="text-2xl font-bold mb-1 text-white">${p.title}</h3>
            <p class="text-xs text-brand-textMuted mb-4">${p.subtitle}</p>
            <p class="text-brand-textMuted text-sm leading-relaxed mb-6">${p.description}</p>

            <div class="flex flex-wrap gap-2 mb-6">
              ${p.technologies
                .map(t => `<span class="bg-white/5 border border-white/10 px-3 py-1 rounded-full text-xs text-brand-textMuted">${t}</span>`)
                .join("")}
            </div>
          </div>
        </div>

        <div class="px-8 pb-8 pt-2 flex flex-wrap gap-3">
          <button onclick="openProjectModal(${p.id})" class="flex-1 bg-brand-primary hover:bg-brand-primaryHover text-white py-2.5 px-4 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 text-sm">
            <i data-lucide="eye" class="w-4 h-4"></i> Voir Détails
          </button>
          ${
            p.reportUrl
              ? `<a href="${p.reportUrl}" target="_blank" rel="noreferrer" class="py-2.5 px-4 border border-white/20 rounded-xl hover:text-brand-primary hover:border-brand-primary transition-colors flex items-center gap-2 text-sm font-medium">
                  <i data-lucide="file-text" class="w-4 h-4"></i> Rapport PDF
                </a>`
              : ""
          }
        </div>
      </div>`
    )
    .join("");

  lucide.createIcons();
}

function renderExperience() {
  const container = document.getElementById("experience-list");
  container.innerHTML = experienceData
    .map(
      exp => `
      <div class="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
        <div class="flex items-center justify-center w-10 h-10 rounded-full border-4 border-brand-bg bg-brand-primary shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow absolute left-0 md:left-1/2 -translate-x-1/2">
          <i data-lucide="briefcase" class="w-4 h-4 text-white"></i>
        </div>

        <div class="w-[calc(100%-4rem)] md:w-[calc(50%-3rem)] glass-panel p-6 md:p-7 rounded-2xl border border-white/10 hover:border-brand-primary/50 transition-all ml-14 md:ml-0">
          <div class="flex flex-col mb-3">
            <h3 class="text-xl font-bold text-white">${exp.role}</h3>
            <span class="text-brand-primary font-semibold text-lg">${exp.company}</span>
          </div>
          <div class="flex flex-wrap items-center gap-4 text-xs text-brand-textMuted mb-4">
            <span class="flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5 text-brand-accent"></i> ${exp.date}</span>
            <span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5 text-brand-accent"></i> ${exp.location}</span>
          </div>
          <p class="text-brand-textMuted text-sm leading-relaxed mb-5">${exp.description}</p>

          <div class="flex flex-wrap gap-2 mb-5">
            ${exp.keywords
              .slice(0, 3)
              .map(kw => `<span class="bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-xs text-brand-textMuted">${kw}</span>`)
              .join("")}
          </div>

          <div class="flex flex-wrap gap-2.5 pt-2 border-t border-white/10">
            <button onclick="openExperienceModal(${exp.id})" class="bg-brand-primary hover:bg-brand-primaryHover text-white px-4 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i> Voir Détails
            </button>
            ${
              exp.reportUrl
                ? `<a href="${exp.reportUrl}" target="_blank" rel="noreferrer" class="border border-white/20 hover:border-brand-primary hover:text-brand-primary px-4 py-2 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5">
                    <i data-lucide="file-text" class="w-3.5 h-3.5"></i> Rapport PDF
                  </a>`
                : ""
            }
          </div>
        </div>
      </div>`
    )
    .join("");

  lucide.createIcons();
}

function openProjectModal(id, galleryIndex = 0) {
  const p = projectsData.find(item => item.id === id);
  if (!p) return;
  activeGalleryIdx = galleryIndex;

  const hasGallery = p.gallery && p.gallery.length > 0;
  const currentImg = hasGallery ? p.gallery[activeGalleryIdx].url : p.image;
  const currentCaption = hasGallery ? p.gallery[activeGalleryIdx].caption : p.title;

  const thumbsHtml =
    hasGallery && p.gallery.length > 1
      ? `<div class="flex justify-center gap-3 pt-2">
          ${p.gallery
            .map(
              (g, idx) => `
              <button onclick="openProjectModal(${p.id}, ${idx})" class="w-24 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                idx === activeGalleryIdx ? "border-brand-primary scale-105" : "border-white/15 opacity-65 hover:opacity-100"
              }">
                <img src="${g.url}" alt="" class="w-full h-full object-cover" />
              </button>`
            )
            .join("")}
        </div>`
      : "";

  const modalBox = document.getElementById("modal-box");
  modalBox.innerHTML = `
    <div class="sticky top-0 z-20 bg-brand-surface/95 backdrop-blur-md px-6 md:px-8 py-5 border-b border-white/10 flex justify-between items-start gap-4">
      <div>
        <span class="text-brand-accent text-xs font-bold uppercase tracking-wider">${p.category}</span>
        <h3 class="text-2xl font-bold text-white mt-1">${p.title}</h3>
        <p class="text-sm text-brand-textMuted">${p.subtitle}</p>
      </div>
      <button onclick="closeModal()" class="p-2 rounded-full bg-white/5 hover:bg-brand-primary text-white transition-colors">
        <i data-lucide="x" class="w-5 h-5"></i>
      </button>
    </div>

    <div class="p-6 md:p-8 space-y-8">
      <div class="space-y-3">
        <div class="rounded-2xl overflow-hidden bg-brand-bg border border-white/10">
          <img src="${currentImg}" alt="${currentCaption}" class="w-full max-h-[430px] object-contain mx-auto" />
        </div>
        <p class="text-xs text-center text-brand-textMuted italic">${currentCaption}</p>
        ${thumbsHtml}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="bg-brand-bg/60 border border-white/10 p-5 rounded-2xl">
          <h4 class="text-sm font-bold uppercase tracking-wider text-brand-primary mb-2 flex items-center gap-2">
            <i data-lucide="layers" class="w-4 h-4"></i> Contexte &amp; Problématique
          </h4>
          <p class="text-sm text-brand-textMuted leading-relaxed">${p.context}</p>
        </div>
        <div class="bg-brand-bg/60 border border-white/10 p-5 rounded-2xl">
          <h4 class="text-sm font-bold uppercase tracking-wider text-brand-accent mb-2 flex items-center gap-2">
            <i data-lucide="cpu" class="w-4 h-4"></i> Architecture &amp; Solution
          </h4>
          <p class="text-sm text-brand-textMuted leading-relaxed">${p.solution}</p>
        </div>
      </div>

      <div>
        <h4 class="text-base font-bold text-white mb-4">Fonctionnalités &amp; Réalisations Clés</h4>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          ${p.features
            .map(
              f => `<div class="flex items-start gap-2.5 bg-white/5 p-3.5 rounded-xl border border-white/5">
                      <i data-lucide="check-circle-2" class="w-4 h-4 text-brand-primary shrink-0 mt-0.5"></i>
                      <span class="text-sm text-brand-text/90">${f}</span>
                    </div>`
            )
            .join("")}
        </div>
      </div>

      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider text-brand-textMuted mb-3">Technologies &amp; Outils Utilisés</h4>
        <div class="flex flex-wrap gap-2">
          ${p.technologies
            .map(t => `<span class="bg-brand-bg border border-white/15 px-3.5 py-1.5 rounded-full text-xs font-medium text-white">${t}</span>`)
            .join("")}
        </div>
      </div>

      ${
        p.reportUrl
          ? `<div class="pt-4 border-t border-white/10 flex flex-wrap gap-4">
              <a href="${p.reportUrl}" target="_blank" rel="noreferrer" class="bg-brand-primary hover:bg-brand-primaryHover text-white px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 text-sm">
                <i data-lucide="file-text" class="w-4 h-4"></i> ${p.reportLabel || "Ouvrir le Rapport PDF"}
              </a>
              <a href="${p.reportUrl}" download class="border border-white/20 hover:bg-white/5 text-white px-6 py-3 rounded-xl font-medium transition-all flex items-center gap-2 text-sm">
                <i data-lucide="download" class="w-4 h-4"></i> Télécharger le PDF
              </a>
            </div>`
          : ""
      }
    </div>
  `;

  document.getElementById("modal-overlay").classList.remove("hidden");
  lucide.createIcons();
}

function openExperienceModal(id) {
  const exp = experienceData.find(item => item.id === id);
  if (!exp) return;

  const modalBox = document.getElementById("modal-box");
  modalBox.innerHTML = `
    <div class="p-6 md:p-8 space-y-6">
      <div class="flex justify-between items-start gap-4 border-b border-white/10 pb-4">
        <div>
          <span class="text-brand-primary font-bold text-sm uppercase tracking-wider">${exp.company}</span>
          <h3 class="text-2xl font-bold text-white mt-1">${exp.role}</h3>
          <div class="flex flex-wrap items-center gap-4 text-xs text-brand-textMuted mt-2">
            <span class="flex items-center gap-1"><i data-lucide="calendar" class="w-3.5 h-3.5"></i> ${exp.date}</span>
            <span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i> ${exp.location}</span>
          </div>
        </div>
        <button onclick="closeModal()" class="p-2 rounded-full bg-white/5 hover:bg-brand-primary text-white transition-colors">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <p class="text-brand-textMuted text-sm leading-relaxed">${exp.description}</p>

      <div>
        <h4 class="text-sm font-bold uppercase tracking-wider text-white mb-3">Missions &amp; Réalisations Techniques</h4>
        <div class="space-y-3">
          ${exp.missions
            .map(
              m => `<div class="flex items-start gap-3 bg-brand-bg/60 p-3.5 rounded-xl border border-white/5">
                      <i data-lucide="check-circle-2" class="w-4 h-4 text-brand-primary shrink-0 mt-0.5"></i>
                      <span class="text-sm text-brand-text/90">${m}</span>
                    </div>`
            )
            .join("")}
        </div>
      </div>

      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-brand-textMuted mb-2.5">Mots-clés &amp; Technologies</h4>
        <div class="flex flex-wrap gap-2">
          ${exp.keywords
            .map(kw => `<span class="bg-brand-bg border border-white/15 px-3 py-1 rounded-full text-xs text-white">${kw}</span>`)
            .join("")}
        </div>
      </div>

      ${
        exp.reportUrl
          ? `<div class="pt-4 border-t border-white/10 flex flex-wrap gap-3">
              <a href="${exp.reportUrl}" target="_blank" rel="noreferrer" class="bg-brand-primary hover:bg-brand-primaryHover text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-colors flex items-center gap-2">
                <i data-lucide="file-text" class="w-4 h-4"></i> Ouvrir le Rapport de Stage (PDF)
              </a>
              <a href="${exp.reportUrl}" download class="border border-white/20 hover:bg-white/5 text-white px-5 py-2.5 rounded-xl font-medium text-sm transition-colors flex items-center gap-2">
                <i data-lucide="download" class="w-4 h-4"></i> Télécharger
              </a>
            </div>`
          : ""
      }
    </div>
  `;

  document.getElementById("modal-overlay").classList.remove("hidden");
  lucide.createIcons();
}

function closeModal() {
  document.getElementById("modal-overlay").classList.add("hidden");
}

document.getElementById("modal-overlay").addEventListener("click", e => {
  if (e.target.id === "modal-overlay") closeModal();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

// Navbar scroll & mobile menu
window.addEventListener("scroll", () => {
  const nav = document.getElementById("navbar");
  if (window.scrollY > 50) {
    nav.classList.add("glass-panel", "py-3");
    nav.classList.remove("py-5");
  } else {
    nav.classList.remove("glass-panel", "py-3");
    nav.classList.add("py-5");
  }
});

const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
mobileBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  mobileMenu.classList.toggle("flex");
});
document.querySelectorAll(".mobile-link").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    mobileMenu.classList.remove("flex");
  });
});

// Direct mailto contact form
document.getElementById("contact-form").addEventListener("submit", e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const subject = encodeURIComponent(fd.get("subject") || "Contact Portfolio");
  const name = fd.get("name") || "";
  const sender = fd.get("email") || "";
  const message = fd.get("message") || "";
  const body = encodeURIComponent(`Bonjour Ines,\n\n${message}\n\nCordialement,\n${name}${sender ? ` (${sender})` : ""}`);
  window.location.href = `mailto:ines.bensalem@polytechnicien.tn?subject=${subject}&body=${body}`;
});

// Initialize page
renderFilters();
renderProjects();
renderExperience();
lucide.createIcons();
