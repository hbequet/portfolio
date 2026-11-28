export type ProjectStep = {
    title: string;
    desc: string;
};

export type ProjectView = {
    tabTitle: string;
    type: "terminal" | "code" | "steps";
    content?: string;
    steps?: ProjectStep[];
};

export type ProjectType = "Perso" | "Pro" | "Universitaire";

export type Project = {
    id: string;
    title: string;
    cleanTitle: string;
    type: ProjectType;
    startYear: number;
    endYear?: number;
    yearDisplay: string;
    kind: string;
    shortDesc: string;
    categoryTag: string;
    tags: string[];
    context: string;
    github?: string;
    demo?: string;
    visibilityLabel?: string;
    status?: "En cours";
    fullDescription: string;
    technicalDetails: string[];
    views: ProjectView[];
};

export type EducationItem = {
    degree: string;
    school: string;
    period: string;
    details: string;
    status?: string;
};

export type ExperienceItem = {
    role: string;
    company: string;
    location: string;
    period: string;
    duration: string;
    status: string;
    projectId: string;
    summary: string;
    highlights: string[];
};

export type TechItem = {
    name: string;
    desc: string;
    filterTag: string;
    count: string;
};

export type TechColumn = {
    title: string;
    items: TechItem[];
};

export type LearningItem = {
    tech: string;
    note?: string;
    status?: string;
};

export type LearningConfig = {
    enabled: boolean;
    label: string;
    items: LearningItem[];
};

export type BlogPost = {
    id: string;
    date: string;
    year: number;
    timestamp: number;
    readTime: string;
    title: string;
    summary: string;
    tags: string[];
    content: string;
};

export type NavItem = {
    id: string;
    label: string;
};

export type MathShape = {
    id: "torus" | "sphere" | "knot";
    label: string;
    shortName: string;
};

export const profile = {
    name: "Hugo Béquet",
    headline: "Développeur conception logicielle, performance & systèmes.",
    intro: "Étudiant en 3ème année de BUT Informatique à l'IUT de Limoges (parcours Réalisation, conception et développement d'applications), je m'intéresse particulièrement à la conception logicielle, à l'architecture et à l'optimisation des performances.",
    internship: {
        badge: "Recherche active de stage — 16 semaines du 22 février au 12 juin 2027",
        title: "Objectif de stage (16 semaines — 22 février au 12 juin 2027)",
        headline: "Recherche de stage de fin d'études (16 semaines) — 22 fév. au 12 juin 2027",
        details:
            "Conception logicielle, développement fullstack / backend ou problématiques techniques exigeantes en performance, systèmes et IA.",
        duration: "16 semaines (22 février – 12 juin 2027)",
        startDate: "22 février 2027",
        type: "Stage de 3ème année de BUT Informatique — Parcours RCDA (IUT de Limoges)",
        location: "Limoges / Chauray (Nouvelle-Aquitaine), France entière ou Télétravail",
        mobility: "Permis B — Véhiculé",
    },
    contactIntro:
        "Étudiant en 3ème année de BUT Informatique à l'IUT de Limoges, je recherche un stage de fin d'études de 16 semaines du 22 février au 12 juin 2027 pour contribuer au développement, à l'architecture logicielle et à la résolution de problèmes complexes.",
    email: "bequet.hg@gmail.com",
    github: {
        url: "https://github.com/hbequet",
        handle: "github.com/hbequet",
        description: "Dépôts publics de mes projets personnels.",
    },
    linkedin: {
        url: "https://www.linkedin.com/in/hgbequet",
        handle: "linkedin.com/in/hgbequet",
        description: "Parcours à l'IUT de Limoges, stage chez APEX Solutions et prise de contact.",
    },
    footer: "Hugo Béquet — Étudiant en 3ème année de BUT Informatique (IUT de Limoges)",
};

export const educationList: EducationItem[] = [
    {
        degree: "BUT Informatique",
        school: "IUT de Limoges",
        period: "Septembre 2024 – Présent",
        details: "Parcours : Réalisation, conception et développement d'applications.",
        status: "3ème année en cours",
    },
    {
        degree: "Baccalauréat Général",
        school: "Lycée Saint-André à Niort",
        period: "Septembre 2023 – Juin 2024",
        details: "Spécialités : Mathématiques, Numérique et Sciences Informatiques (NSI).",
    },
];

export const experienceHighlight: ExperienceItem = {
    role: "Stagiaire Développeur Python (R&D)",
    company: "APEX Solutions",
    location: "Cambes",
    period: "Avril – Juin 2026",
    duration: "10 semaines",
    status: "Stage de 2e année — terminé",
    projectId: "stage-apex-tsunami",
    summary:
        "Développement en autonomie d'un MVP en Python (simulateur physique TSUNAMI) pour le calcul des impacts d'une explosion sous-marine (ondes directes/réfléchies et dynamique de la bulle de gaz).",
    highlights: [
        "Acquisition de la bibliographie technique en anglais sur les explosions sous-marines.",
        "Temps d'exécution divisé par 150 (0,018 s en moyenne) via profiling cProfile, refonte Data-Oriented Design (AoS → SoA NumPy) et vectorisation SIMD.",
        "Échantillonnage temporel adaptatif (jusqu'à 50 µs sur les pics) et résolution d'EOM avec SciPy (solve_ivp).",
    ],
};

export const profileExtras = {
    languages: [
        { name: "Anglais", level: "Niveau B2 — courant technique" },
    ],
    softSkills: [
        "Capacité d'analyse",
        "Organisation et anticipation",
        "Autonomie",
        "Travail d'équipe",
    ],
    interests: [
        { name: "Culture japonaise", detail: "Langue et société" },
        { name: "Jeux vidéo", detail: "Créativité, game design" },
    ],
};

export const navItems: NavItem[] = [
    { id: "presentation", label: "Présentation" },
    { id: "formations", label: "Parcours" },
    { id: "projets", label: "Projets" },
    { id: "technos", label: "Compétences" },
    { id: "blogs", label: "Blogs" },
    { id: "contact", label: "Contact & Stage" },
];

export const mathShapes: MathShape[] = [
    { id: "torus", label: "Tore 3D (projection 2D)", shortName: "Tore" },
    { id: "sphere", label: "Sphère paramétrique", shortName: "Sphère" },
    { id: "knot", label: "Nœud de trèfle 3D", shortName: "Hélice" },
];

export const projects: Project[] = [
    {
        id: "stage-apex-tsunami",
        title: "Simulateur physique TSUNAMI | Pro",
        cleanTitle: "Simulateur physique TSUNAMI",
        type: "Pro",
        startYear: 2026,
        endYear: 2026,
        yearDisplay: "Avril – Juin 2026",
        kind: "Stage de 2e année (10 semaines) — APEX Solutions, Cambes",
        shortDesc:
            "MVP en Python pour le calcul des impacts d'une explosion sous-marine : temps d'exécution divisé par 150 (0,018 s) via DoD (SoA NumPy) et vectorisation SIMD.",
        categoryTag: "Python",
        tags: ["Python", "NumPy", "SciPy", "Panel", "cProfile", "Performance"],
        context:
            "Stagiaire Développeur Python en autonomie chez APEX Solutions (Cambes) — Avril – Juin 2026 (10 semaines, terminé)",
        visibilityLabel: "Code privé (entreprise)",
        fullDescription:
            "Développement d'un MVP en Python pour le simulateur physique TSUNAMI destiné à calculer les impacts d'une explosion sous-marine (propagation des ondes directes/réfléchies et dynamique de la bulle de gaz), à partir de la bibliographie technique en anglais fournie par l'entreprise.",
        technicalDetails: [
            "Analyse du sujet : acquisition de la bibliographie technique en anglais sur les explosions sous-marines.",
            "Division par 150 du temps d'exécution (0,018 s en moyenne) via profilage de la pile d'appels (cProfile).",
            "Refactoring architectural vers un paradigme Data-Oriented Design (DoD) : passage d'une structure AoS à une structure SoA via NumPy.",
            "Optimisation algorithmique : vectorisation (SIMD) et échantillonnage temporel adaptatif (précision accrue jusqu'à 50 µs sur les pics).",
            "Modélisation mathématique : intégration de solveurs complexes (SciPy solve_ivp) pour résoudre les équations différentielles de mouvement (EOM) et visualisation avec Panel.",
        ],
        views: [
            {
                tabTitle: "Profiling & Gain x150",
                type: "terminal",
                content: `$ python -m cProfile -s cumtime run_tsunami_sim.py
[TSUNAMI] Initialisation du modèle physique...
[Legacy AoS] Temps moyen par simulation : 2.710 s
[Refonte SoA + SIMD] Vectorisation NumPy activée
[Adaptive Step] Précision dynamique : jusqu'à 50 µs sur les pics
[Solver] SciPy solve_ivp terminé avec succès
[Benchmark] Temps moyen mesuré : 0.018 s (Gain : x150)`,
            },
            {
                tabTitle: "Extrait (SoA & Vectorisation)",
                type: "code",
                content: `# Passage d'une approche orientée objet (AoS) à une Structure of Arrays (SoA)
class TsunamiStateSoA:
    def __init__(self, n_nodes: int):
        self.pos_x = np.zeros(n_nodes, dtype=np.float64)
        self.vel_x = np.zeros(n_nodes, dtype=np.float64)
        self.acc_x = np.zeros(n_nodes, dtype=np.float64)

def compute_forces_vectorized(state: TsunamiStateSoA, k: float, damping: float):
    # Calcul vectorisé SIMD sur tableaux contigus en mémoire sans boucle Python
    dx = np.diff(state.pos_x, prepend=0.0)
    state.acc_x[:] = -k * dx - damping * state.vel_x`,
            },
            {
                tabTitle: "Étapes d'optimisation",
                type: "steps",
                steps: [
                    {
                        title: "1. Profiling avec cProfile",
                        desc: "Identification des goulots d'étranglement liés aux instanciations d'objets Python et aux boucles d'intégration.",
                    },
                    {
                        title: "2. Refonte Data-Oriented (AoS -> SoA)",
                        desc: "Réorganisation des données en tableaux contigus NumPy pour exploiter le cache CPU et la vectorisation SIMD.",
                    },
                    {
                        title: "3. Échantillonnage adaptatif & SciPy",
                        desc: "Résolution des équations différentielles de mouvement via solve_ivp avec un pas de temps adaptatif descendant jusqu'à 50 µs sur les pics.",
                    },
                ],
            },
        ],
    },
    {
        id: "erp-iut",
        title: "Projet ERP pour l'IUT de Limoges | Universitaire",
        cleanTitle: "Projet ERP pour l'IUT",
        type: "Universitaire",
        startYear: 2024,
        endYear: 2026,
        yearDisplay: "2024 – 2026",
        kind: "SAÉ — Équipe agile (5 puis 10)",
        shortDesc:
            "Plateforme web fullstack (Java Spring Boot, Vue.js, MariaDB) pour la gestion des ressources administratives des enseignants de l'IUT de Limoges, menée sur 2 ans.",
        categoryTag: "Spring Boot / Vue.js",
        tags: ["Java", "Spring Boot", "Vue.js", "API REST", "MariaDB", "JUnit", "SonarQube"],
        context: "Projet académique (SAÉ) sur 2 ans — Développement backend et base de données en équipe agile (5 puis 10)",
        visibilityLabel: "Code privé",
        fullDescription:
            "Conception et développement d'une plateforme web fullstack destinée à simplifier la gestion des ressources administratives des enseignants de l'IUT de Limoges. Projet piloté sur le cycle de vie complet pendant 2 ans jusqu'à la mise en production et la maintenance.",
        technicalDetails: [
            "Conception et développement fullstack (Java Spring Boot, Vue.js, API REST, MariaDB) d'un ERP interne utilisé pour la gestion administrative des ressources de l'IUT.",
            "Pilotage du cycle de vie complet sur 2 ans : recueil des besoins clients, dossiers de conception, développement agile, mise en production et maintenance.",
            "Mise en place de tests unitaires (JUnit), revues de code et contrôle continu de la qualité et de la maintenabilité via SonarQube.",
        ],
        views: [
            {
                tabTitle: "Architecture Fullstack",
                type: "steps",
                steps: [
                    {
                        title: "1. Recueil des besoins & Conception",
                        desc: "Échanges avec les enseignants de l'IUT, dossiers de conception, modélisation MariaDB et définition des contrats d'API REST.",
                    },
                    {
                        title: "2. Développement Backend & Frontend",
                        desc: "Implémentation du backend Java Spring Boot, de la base de données et des vues Vue.js en équipe agile.",
                    },
                    {
                        title: "3. Qualité SonarQube & Production",
                        desc: "Tests unitaires JUnit, revues de code strictes sous SonarQube, déploiement en production et maintenance.",
                    },
                ],
            },
            {
                tabTitle: "Extrait API Spring Boot",
                type: "code",
                content: `@RestController
@RequestMapping("/api/v1/resources")
public class ResourceController {

    private final ResourceService resourceService;

    public ResourceController(ResourceService resourceService) {
        this.resourceService = resourceService;
    }

    @GetMapping("/teacher/{teacherId}")
    public ResponseEntity<List<ResourceDTO>> getByTeacher(@PathVariable Long teacherId) {
        return ResponseEntity.ok(resourceService.findResourcesByTeacher(teacherId));
    }
}`,
            },
            {
                tabTitle: "Qualité & Tests",
                type: "terminal",
                content: `$ ./mvnw clean test sonar:sonar
[INFO] Running JUnit unit & integration tests...
[INFO] Tests run: 42, Failures: 0, Errors: 0, Skipped: 0
[INFO] Quality Gate: PASSED (SonarQube)
$ npm run build
✓ Vue.js production bundle generated successfully`,
            },
        ],
    },
    {
        id: "flapu2engine",
        title: "Émulateur de Processeur (FlaPU2Engine) | Perso",
        cleanTitle: "Émulateur de Processeur (FlaPU2Engine)",
        type: "Perso",
        startYear: 2024,
        endYear: 2024,
        yearDisplay: "Juillet – Août 2024",
        kind: "Projet personnel (2 mois)",
        shortDesc:
            "Émulateur en C++17 d'un processeur 8-bit (16 registres, > 65 Mo de mémoire, IVT 255 entrées) avec assembleur sur mesure, tests GoogleTest et débogueur ImGui.",
        categoryTag: "C++17",
        tags: ["C++17", "xmake", "ImGui", "GoogleTest", "nlohmann_json"],
        context: "Projet personnel en autonomie — Juillet – Août 2024",
        github: "https://github.com/hbequet/FlaPU2Engine",
        fullDescription:
            "Développement complet en C++17 (premier projet dans ce langage) d'un émulateur de processeur 8-bit (16 registres, mémoire configurable au-delà de 65 Mo) capable d'interpréter et d'exécuter un langage d'assemblage conçu sur mesure, accompagné d'une interface de débogage ImGui.",
        technicalDetails: [
            "Architecture complète d'un processeur virtuel en C++17 (registres, mémoire, pile d'appels, table de vecteurs d'interruptions IVT de 255 entrées avec masquage INT/IRT et 23 ports d'E/S bufferisés).",
            "Build cross-platform configuré avec xmake (MSVC sous Windows et GCC sous Arch Linux).",
            "Langage d'assemblage personnalisé avec préprocesseur (labels, macros define, résolution des ports, pseudo-instructions) validé par tests unitaires GoogleTest (gtest).",
            "Interface graphique ImGui permettant d'émuler des périphériques (écran 1280×720, clavier, afficheurs) et de déboguer en temps réel (registres, mémoire, flags, fréquence d'horloge).",
        ],
        views: [
            {
                tabTitle: "Cycle & Interruptions",
                type: "code",
                content: `void CPU::step() {
    uint16_t instr = memory.read16(regs.pc);
    regs.pc += 2;

    uint8_t opcode = (instr >> 12) & 0x0F;
    uint8_t regA   = (instr >> 8)  & 0x0F;
    uint8_t imm8   = instr & 0xFF;

    switch (opcode) {
        case OP_LDI: regs.r[regA] = imm8; break;
        case OP_ADD: alu_add(regA, imm8); break;
        case OP_INT: mask_interrupts(); push_pc(); jump_ivt(imm8); break;
        case OP_IRT: restore_pc(); unmask_interrupts(); break;
    }
}`,
            },
            {
                tabTitle: "Build xmake & Tests gtest",
                type: "terminal",
                content: `$ xmake build && xmake run tests
[xmake]: compiling.release src/cpu.cpp
[xmake]: linking FlaPU2Engine (Windows MSVC / Arch Linux GCC)
[==========] Running 18 tests from 4 test suites.
[  PASSED  ] 18 tests.`,
            },
            {
                tabTitle: "Architecture matérielle simulée",
                type: "steps",
                steps: [
                    {
                        title: "1. Cœur 8-bit & Interruptions",
                        desc: "16 registres, mémoire > 65 Mo, IVT de 255 entrées avec masquage automatique jusqu'au retour IRT et 23 ports d'E/S.",
                    },
                    {
                        title: "2. Préprocesseur & Assembleur",
                        desc: "Résolution des labels, macros define, ports et pseudo-instructions avec validation continue sous GoogleTest.",
                    },
                    {
                        title: "3. Débogueur temps réel ImGui",
                        desc: "Visualisation des registres, de la mémoire et des flags avec périphériques émulés (écran 1280×720, file clavier, timer).",
                    },
                ],
            },
        ],
    },
    {
        id: "rl-belote",
        title: "Reinforcement Learning — IA pour la Belote | Perso",
        cleanTitle: "RL — IA pour la Belote",
        type: "Perso",
        startYear: 2025,
        endYear: 2025,
        yearDisplay: "Août 2025",
        kind: "Projet personnel (1 mois)",
        shortDesc:
            "IA apprenant à jouer à la Belote par renforcement : moteur de règles en Rust exposé vers Python via Maturin (PyO3) et entraîné avec PyTorch.",
        categoryTag: "Rust / PyTorch",
        tags: ["Rust", "Python", "PyTorch", "Maturin"],
        context: "Projet personnel en autonomie — Août 2025",
        github: "https://github.com/hbequet/rl_belote",
        fullDescription:
            "Création d'une intelligence artificielle capable d'apprendre de manière autonome à jouer à la Belote par apprentissage par renforcement. L'environnement et les règles sont codés en Rust pour maximiser la vitesse de simulation, puis exposés à Python/PyTorch via Maturin (PyO3).",
        technicalDetails: [
            "Développement du moteur de règles et de simulation du jeu de Belote en Rust pour maximiser la vitesse d'exécution des parties d'entraînement.",
            "Exposition de l'environnement Rust vers Python via Maturin (PyO3) et entraînement du modèle de décision avec PyTorch.",
            "Découplage de l'apprentissage entre phase d'enchère et phase de jeu grâce à un modèle heuristique initial pour stabiliser la convergence des deux modèles.",
        ],
        views: [
            {
                tabTitle: "Binding Rust / Python (PyO3)",
                type: "code",
                content: `#[pyclass]
pub struct BeloteEnv {
    state: GameState,
}

#[pymethods]
impl BeloteEnv {
    #[new]
    pub fn new() -> Self {
        Self { state: GameState::new_random_deal() }
    }

    pub fn step(&mut self, card_idx: u8) -> (Vec<f32>, f32, bool) {
        let reward = self.state.play_card(card_idx);
        let obs = self.state.encode_observation();
        (obs, reward, self.state.is_terminal())
    }
}`,
            },
            {
                tabTitle: "Console d'entraînement",
                type: "terminal",
                content: `$ maturin develop --release
📦 Built wheel for abi3 Python ≥ 3.10
🛠 Installed rl_belote-0.1.0
$ python train_agent.py
[Rust Env] Simulation haute fréquence active
[Phase Jeu] Bootstrapping via heuristique pour stabiliser l'enchère
[Result] Modèles d'enchère et de jeu convergents`,
            },
            {
                tabTitle: "Architecture hybride",
                type: "steps",
                steps: [
                    {
                        title: "1. Simulation rapide en Rust",
                        desc: "Moteur de règles complet en Rust pour exécuter un grand volume de parties sans surcoût Python.",
                    },
                    {
                        title: "2. Interopérabilité Maturin (PyO3)",
                        desc: "Compilation en module Python natif directement exploitable par PyTorch.",
                    },
                    {
                        title: "3. Stratégie d'entraînement en 2 phases",
                        desc: "Amorçage de la phase de jeu par une heuristique afin d'éviter le blocage mutuel entre enchères et jeu de la carte.",
                    },
                ],
            },
        ],
    },
    {
        id: "projet-latice",
        title: "Projet Latice | Universitaire",
        cleanTitle: "Projet Latice",
        type: "Universitaire",
        startYear: 2024,
        endYear: 2024,
        yearDisplay: "Avril – Juin 2024",
        kind: "Projet académique — Équipe de 4",
        shortDesc:
            "Application de bureau en Java et JavaFX pour jouer à une variante personnalisée du jeu de plateau Latice, structurée selon une architecture MVC testée sous JUnit.",
        categoryTag: "Java / JavaFX",
        tags: ["Java", "JavaFX", "JUnit", "MVC"],
        context: "Projet académique en équipe de 4 (développement fullstack) — Avril – Juin 2024",
        visibilityLabel: "Code privé",
        fullDescription:
            "Conception et développement d'une application de bureau permettant de jouer à une variante personnalisée du jeu de plateau Latice, avec une séparation stricte entre le moteur de règles et les interfaces d'affichage.",
        technicalDetails: [
            "Développement de la logique métier et des règles du jeu en Java avec couverture de tests unitaires sous JUnit.",
            "Réalisation de l'interface graphique interactive avec JavaFX.",
            "Séparation stricte entre le moteur de règles et l'affichage (JavaFX / terminal) via une architecture MVC et des EventHandler.",
        ],
        views: [
            {
                tabTitle: "Architecture MVC",
                type: "steps",
                steps: [
                    {
                        title: "1. Modèle & Règles métier (Java)",
                        desc: "Implémentation du plateau, des tuiles et des validations de coups en Java pur, indépendamment de l'interface.",
                    },
                    {
                        title: "2. Contrôleurs & EventHandler",
                        desc: "Découplage strict permettant d'alimenter aussi bien la vue JavaFX que l'affichage terminal.",
                    },
                    {
                        title: "3. Tests unitaires JUnit",
                        desc: "Vérification automatisée des règles du jeu et des cas limites.",
                    },
                ],
            },
            {
                tabTitle: "Extrait EventHandler MVC",
                type: "code",
                content: `public class TileClickHandler implements EventHandler<MouseEvent> {
    private final GameController controller;
    private final int row;
    private final int col;

    @Override
    public void handle(MouseEvent event) {
        controller.playSelectedTile(row, col);
    }
}`,
            },
        ],
    },
    {
        id: "streaming-nosql",
        title: "Streaming vidéo — Architecture NoSQL | Universitaire",
        cleanTitle: "Plateforme de streaming vidéo — Architecture NoSQL",
        type: "Universitaire",
        startYear: 2026,
        endYear: 2027,
        yearDisplay: "Fin 2026 – Début 2027",
        kind: "Module R5.10 NoSQL — En cours",
        status: "En cours",
        shortDesc:
            "Conception d'architecture NoSQL polyglotte réalisée (MongoDB, Cassandra, Redis, Neo4j, Elasticsearch) pour une plateforme mondiale de streaming ; prototype web React/Tailwind en cours de réalisation.",
        categoryTag: "NoSQL / Distribué",
        tags: ["NoSQL", "MongoDB", "Cassandra", "Redis", "Neo4j", "React", "Tailwind CSS"],
        context: "Projet académique (Module R5.10 NoSQL) — Dossier d'architecture terminé, prototype web en cours de réalisation (avant février 2027)",
        visibilityLabel: "En cours de développement",
        fullDescription:
            "Conception de l'architecture de données NoSQL d'une plateforme de streaming vidéo à dimension mondiale (plusieurs millions de comptes, dizaines de milliers de connexions simultanées et millions d'événements d'historique par jour). Le dossier d'architecture est terminé et un prototype web fonctionnel (React, Tailwind CSS) est en cours de réalisation.",
        technicalDetails: [
            "Architecture réalisée : persistance polyglotte adaptée aux volumétries — MongoDB (comptes et catalogue), Apache Cassandra (historique et événements à fort débit), Redis (sessions, cache et reprise de lecture), Neo4j (recommandations par graphe) et Elasticsearch.",
            "Architecture réalisée : stratégies de partitionnement (répartition géographique, consistent hashing, clés par utilisateur), réplication multi-datacenter (RF = 3, Replica Set) et arbitrages CAP par fonctionnalité (CP pour comptes/favoris, AP pour catalogue/lecture/recommandations).",
            "En cours de réalisation : développement d'un prototype web (React, Tailwind CSS) couvrant la gestion des utilisateurs, le catalogue, l'historique et une fonctionnalité avancée (prévu avant février 2027).",
        ],
        views: [
            {
                tabTitle: "Persistance polyglotte (Réalisé)",
                type: "steps",
                steps: [
                    {
                        title: "MongoDB — Comptes & Catalogue",
                        desc: "Stockage documentaire des profils et métadonnées hétérogènes avec Replica Set et cohérence forte (CP) sur les comptes/favoris.",
                    },
                    {
                        title: "Apache Cassandra — Historique & Événements",
                        desc: "Ingestion à fort débit d'écriture avec consistent hashing et réplication multi-datacenter (RF = 3, priorité AP).",
                    },
                    {
                        title: "Redis & Neo4j & Elasticsearch",
                        desc: "Latence milliseconde pour les sessions et la reprise de lecture (Redis), recommandations par graphe (Neo4j) et recherche catalogue (Elasticsearch).",
                    },
                    {
                        title: "En cours — Prototype web React / Tailwind CSS",
                        desc: "Implémentation en cours de réalisation avant février 2027 (non encore déployé).",
                    },
                ],
            },
            {
                tabTitle: "Arbitrages CAP & Sharding",
                type: "terminal",
                content: `[Architecture R5.10 - Dossier terminé]
- Comptes & Favoris  -> CP (Cohérence forte, MongoDB Replica Set)
- Catalogue & Search -> AP (Disponibilité prioritaire, Elasticsearch / MongoDB)
- Historique events  -> AP (Cassandra, RF=3, Consistent Hashing)
- Sessions & Reprise -> Redis (Cache en mémoire, latence < 1 ms)
- Recommandations    -> Neo4j (Graphe relationnel, cohérence éventuelle)

[Statut Prototype Web : EN COURS]
- Stack prévue : React + Tailwind CSS (avant février 2027)`,
            },
        ],
    },
    {
        id: "homelab-nixos",
        title: "Homelab auto-hébergé sous NixOS | Perso",
        cleanTitle: "Homelab auto-hébergé sous NixOS",
        type: "Perso",
        startYear: 2026,
        endYear: 2026,
        yearDisplay: "Été 2026 (continu)",
        kind: "Projet personnel — Infrastructure & Auto-hébergement",
        shortDesc:
            "Serveur personnel auto-hébergé sous NixOS géré de manière déclarative via Nix Flakes, regroupant une dizaine de services modulaires sans collisions de ports.",
        categoryTag: "NixOS / IaC",
        tags: ["NixOS", "Nix", "Linux", "Docker", "Forgejo", "Pi-hole"],
        context: "Projet personnel — Administration système & configuration déclarative (Été 2026, maintenance continue)",
        visibilityLabel: "Code privé",
        fullDescription:
            "Mise en place et maintenance d'un serveur personnel auto-hébergé sous NixOS géré de manière déclarative via Nix Flakes, regroupant une dizaine de services quotidiens (forge Git, DNS local, synchronisation de fichiers, multimédia et gestion de conteneurs).",
        technicalDetails: [
            "Configuration déclarative et reproductible d'un serveur Linux sous NixOS (Nix Flakes) hébergeant une dizaine de services (Forgejo, Pi-hole, Portainer/Docker, Syncthing, FileBrowser, Jellyfin, Homepage).",
            "Structuration modulaire de l'infrastructure (un fichier .nix indépendant par service) versionnée sous Git.",
            "Implémentation d'un mécanisme d'attribution dynamique des ports entre les définitions de services pour éviter les collisions de configuration.",
        ],
        views: [
            {
                tabTitle: "Architecture modulaire Nix",
                type: "steps",
                steps: [
                    {
                        title: "1. Flake central & Déclaratif",
                        desc: "Entrée unique flake.nix garantissant une configuration système reproductible et versionnée sous Git.",
                    },
                    {
                        title: "2. Modules .nix par service",
                        desc: "Isolation de Forgejo, Pi-hole, Portainer, Syncthing, FileBrowser, Jellyfin et Homepage dans des fichiers dédiés.",
                    },
                    {
                        title: "3. Attribution dynamique des ports",
                        desc: "Résolution centralisée des ports entre services pour supprimer les conflits réseau lors des ajouts ou mises à jour.",
                    },
                ],
            },
            {
                tabTitle: "Extrait Flake NixOS",
                type: "code",
                content: `{
  description = "Homelab NixOS déclaratif";

  outputs = { self, nixpkgs, ... }: {
    nixosConfigurations.homelab = nixpkgs.lib.nixosSystem {
      system = "x86_64-linux";
      modules = [
        ./hosts/homelab/configuration.nix
        ./services/forgejo.nix
        ./services/pihole.nix
        ./services/syncthing.nix
        ./services/portainer.nix
      ];
    };
  };
}`,
            },
        ],
    },
];

/* =================================================================
   DÉTERMINATION DYNAMIQUE AUTOMATIQUE DE TOUS LES ITEMS DE FILTRES PROJETS
================================================================== */

export const projectTypes = [
    "Tous",
    ...Array.from(new Set(projects.map((p) => p.type))),
];

export const allProjectYears: number[] = Array.from(
    new Set(
        projects.flatMap((p) => {
            const end = p.endYear ?? p.startYear;
            const years: number[] = [];
            for (let y = p.startYear; y <= end; y++) {
                years.push(y);
            }
            return years;
        })
    )
).sort((a, b) => b - a);

export type TechWithCount = {
    name: string;
    count: number;
};

export const allProjectTechnologies: TechWithCount[] = Array.from(
    new Set(projects.flatMap((p) => p.tags))
)
    .sort((a, b) => a.localeCompare(b, "fr", { sensitivity: "base" }))
    .map((tech) => ({
        name: tech,
        count: projects.filter((p) => p.tags.includes(tech)).length,
    }));

export const techColumns: TechColumn[] = [
    {
        title: "Langages & Backend",
        items: [
            {
                name: "Java & Spring Boot",
                desc: "API REST, architecture MVC, projet ERP IUT sur 2 ans",
                filterTag: "Spring Boot",
                count: "ERP IUT",
            },
            {
                name: "Python",
                desc: "R&D calcul scientifique (TSUNAMI), scripts et IA",
                filterTag: "Python",
                count: "Stage + IA",
            },
            {
                name: "Kotlin, Bash & SQL",
                desc: "Développement applicatif, scripting Linux et requêtage",
                filterTag: "Linux",
                count: "BUT / Infra",
            },
        ],
    },
    {
        title: "Frontend & Interfaces",
        items: [
            {
                name: "Vue.js",
                desc: "Interfaces web réactives (ERP IUT de Limoges)",
                filterTag: "Vue.js",
                count: "1 projet",
            },
            {
                name: "React & Tailwind CSS",
                desc: "Prototype web en cours (plateforme streaming NoSQL)",
                filterTag: "React",
                count: "En cours",
            },
            {
                name: "JavaFX & ImGui",
                desc: "Interfaces desktop MVC (Latice) et débogueur CPU",
                filterTag: "ImGui",
                count: "2 projets",
            },
        ],
    },
    {
        title: "Bases de données",
        items: [
            {
                name: "MariaDB & MySQL",
                desc: "Modélisation relationnelle et production (ERP IUT)",
                filterTag: "MariaDB",
                count: "ERP IUT",
            },
            {
                name: "PostgreSQL & SQL Server",
                desc: "Bases relationnelles, intégrité et requêtes avancées",
                filterTag: "MariaDB",
                count: "SGBD",
            },
            {
                name: "MongoDB & NoSQL",
                desc: "Cassandra, Redis, Neo4j, Elasticsearch (CAP, sharding)",
                filterTag: "NoSQL",
                count: "En cours",
            },
        ],
    },
    {
        title: "DevOps, Build & Qualité",
        items: [
            {
                name: "Nix / NixOS (Flakes)",
                desc: "Configuration déclarative Linux et homelab auto-hébergé",
                filterTag: "NixOS",
                count: "Homelab",
            },
            {
                name: "Docker & VirtualBox",
                desc: "Conteneurisation (Portainer) et virtualisation",
                filterTag: "Docker",
                count: "Infra",
            },
            {
                name: "Git, CI/CD & SonarQube",
                desc: "Qualité de code, revues et intégration continue",
                filterTag: "SonarQube",
                count: "Qualité",
            },
            {
                name: "JUnit, GoogleTest & xmake",
                desc: "Tests unitaires Java/C++ et builds cross-platform",
                filterTag: "JUnit",
                count: "Tests",
            },
        ],
    },
    {
        title: "Bas niveau, Perf & IA",
        items: [
            {
                name: "C++17 (MSVC / GCC)",
                desc: "Émulateur de processeur 8-bit, nlohmann_json, gestion mémoire",
                filterTag: "C++17",
                count: "1 projet",
            },
            {
                name: "Rust & Maturin (PyO3)",
                desc: "Moteur de simulation haute fréquence et pont Python",
                filterTag: "Rust",
                count: "1 projet",
            },
            {
                name: "NumPy, SciPy, Panel, cProfile",
                desc: "Data-Oriented Design (SoA), vectorisation SIMD, solve_ivp",
                filterTag: "NumPy",
                count: "Stage R&D",
            },
            {
                name: "PyTorch (RL)",
                desc: "Apprentissage par renforcement (agent Belote)",
                filterTag: "PyTorch",
                count: "1 projet",
            },
        ],
    },
];

/* =================================================================
   CONFIGURATION DES APPRENTISSAGES EN COURS & VEILLE (CONFIGURABLE)
================================================================== */
export const learning: LearningConfig = {
    enabled: true,
    label: "En cours & Veille technique :",
    items: [
        {
            tech: "Architecture NoSQL & React/Tailwind",
            note: "Prototype streaming en cours (Module R5.10)",
        },
        {
            tech: "NixOS / IaC",
            note: "Maintenance continue du homelab",
        },
    ],
};

/* =================================================================
   ARTICLES DE BLOG
================================================================== */
export const blogPosts: BlogPost[] = [
    {
        id: "blog-tsunami-perf",
        date: "Juin 2026",
        year: 2026,
        timestamp: new Date("2026-06-01").getTime(),
        readTime: "6 min de lecture",
        title: "Comment j'ai divisé par 150 le temps d'exécution d'un simulateur en Python",
        summary:
            "Retour sur mon stage R&D chez APEX Solutions : profiling avec cProfile, passage d'une architecture AoS à SoA avec NumPy et vectorisation SIMD.",
        tags: ["Python", "NumPy", "Performance", "Data-Oriented Design"],
        content: `
            <p class="text-text-light leading-relaxed mb-4">
                Lors de mon stage de 10 semaines chez APEX Solutions (avril – juin 2026), j'ai conçu le MVP du simulateur physique <strong>TSUNAMI</strong> en Python à partir de publications scientifiques en anglais. La première version fonctionnelle mettait plus de 2,7 secondes par exécution, ce qui était trop lent pour des analyses itératives.
            </p>
            <h4 class="text-base font-semibold text-text-main mt-6 mb-2">1. Mesurer avant d'optimiser avec cProfile</h4>
            <p class="text-text-light leading-relaxed mb-4">
                En profilant l'exécution avec <code>cProfile</code>, j'ai constaté que la majorité du temps CPU était perdue dans l'itération sur des listes d'objets Python (format <em>Array of Structures</em> — AoS) et dans les appels répétés lors de la résolution des équations du mouvement avec SciPy (<code>solve_ivp</code>).
            </p>
            <h4 class="text-base font-semibold text-text-main mt-6 mb-2">2. Refonte en Data-Oriented Design (SoA) et SIMD</h4>
            <p class="text-text-light leading-relaxed mb-4">
                En réorganisant les données en <em>Structure of Arrays</em> (SoA) directement dans des tableaux contigus NumPy, tous les calculs vectoriels ont pu être délégués aux instructions SIMD en C sous-jacentes. Couplé à un échantillonnage temporel adaptatif (jusqu'à 50 µs de précision uniquement sur les pics), le temps moyen d'exécution est tombé à <strong>0,018 seconde</strong>, soit un facteur 150.
            </p>
        `,
    },
    {
        id: "blog-rust-pytorch-maturin",
        date: "Mai 2026",
        year: 2026,
        timestamp: new Date("2026-05-01").getTime(),
        readTime: "5 min de lecture",
        title: "Relier Rust et PyTorch avec Maturin pour entraîner une IA à la Belote",
        summary:
            "Pourquoi coder l'environnement de jeu en Rust permet d'éliminer le goulot d'étranglement CPU pendant un entraînement par renforcement.",
        tags: ["Rust", "Python", "PyTorch", "Maturin"],
        content: `
            <p class="text-text-light leading-relaxed mb-4">
                En apprentissage par renforcement, l'entraînement d'un agent nécessite de simuler des millions de parties. Si le réseau de neurones tourne sur GPU avec PyTorch, la logique des règles de la Belote, elle, s'exécute sur le processeur.
            </p>
            <h4 class="text-base font-semibold text-text-main mt-6 mb-2">Le meilleur des deux mondes</h4>
            <p class="text-text-light leading-relaxed mb-4">
                Avec <strong>Maturin</strong> (et PyO3), j'ai écrit toute la machine à états de la Belote en Rust tout en l'important en une ligne dans mon script Python comme une librairie native. On conserve ainsi la souplesse de PyTorch pour l'entraînement et la vitesse brute de Rust pour les simulations.
            </p>
        `,
    },
    {
        id: "blog-cpu-emulateur",
        date: "Mars 2026",
        year: 2026,
        timestamp: new Date("2026-03-01").getTime(),
        readTime: "5 min de lecture",
        title: "Concevoir un émulateur de processeur 8-bit et son assembleur en C++17",
        summary:
            "Retour sur FlaPU2Engine : table de vecteurs d'interruptions, ports d'E/S, préprocesseur assembleur et débogueur temps réel sous ImGui.",
        tags: ["C++17", "xmake", "ImGui", "GoogleTest"],
        content: `
            <p class="text-text-light leading-relaxed mb-4">
                Concevoir un processeur virtuel 8-bit complet en C++17 oblige à maîtriser chaque détail du cycle Fetch-Decode-Execute, de la pile d'appels et de la gestion des interruptions matérielles et logicielles.
            </p>
            <h4 class="text-base font-semibold text-text-main mt-6 mb-2">Fiabilité et observabilité</h4>
            <p class="text-text-light leading-relaxed">
                Avec <strong>FlaPU2Engine</strong> (compilé avec <code>xmake</code> sous Windows et Arch Linux), j'ai implémenté une IVT de 255 entrées avec masquage automatique, 23 ports d'E/S, un préprocesseur assembleur testé sous <code>GoogleTest</code> et un débogueur temps réel sous <code>ImGui</code>.
            </p>
        `,
    },
    {
        id: "blog-workflow-arch-hyprland-neovim",
        date: "Janvier 2026",
        year: 2026,
        timestamp: new Date("2026-01-01").getTime(),
        readTime: "4 min de lecture",
        title: "Mon environnement de développement : Arch Linux, Hyprland et Neovim",
        summary:
            "Organisation de mon poste de travail au quotidien pour naviguer rapidement entre mes projets backend, mes terminaux et mon éditeur.",
        tags: ["Arch Linux", "Hyprland", "Neovim", "Workflow"],
        content: `
            <p class="text-text-light leading-relaxed mb-4">
                Au quotidien, je travaille sous <strong>Arch Linux</strong> avec le compositeur Wayland en pavage (tiling) <strong>Hyprland</strong>, et j'utilise <strong>CachyOS (KDE Plasma)</strong> sur ma partition dédiée au jeu.
            </p>
            <h4 class="text-base font-semibold text-text-main mt-6 mb-2">Tout au clavier avec Neovim</h4>
            <p class="text-text-light leading-relaxed">
                Associé à Neovim configuré avec les serveurs LSP (Java, Rust, C++, Python, Vue), le tiling window manager permet de passer instantanément du code source aux conteneurs Docker et aux tests sans jamais quitter le clavier.
            </p>
        `,
    },
];

// Détermination dynamique automatique des années de blog disponibles
export const allBlogYears: number[] = Array.from(
    new Set(blogPosts.map((b) => b.year))
).sort((a, b) => b - a);
