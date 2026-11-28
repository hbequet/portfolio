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
    years?: number[];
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
    slug: string;
    date: string;
    year: number;
    timestamp: number;
    readTime: string;
    title: string;
    summary: string;
    tags: string[];
    project?: string;
    projectId?: string;
    content: string;
};

export type NavItem = {
    id: string;
    label: string;
};

export type SimulatorMode = {
    id: "soa" | "aos" | "peak";
    label: string;
    shortName: string;
    layoutLabel: string;
    execLabel: string;
    stepLabel: string;
};

export const profile = {
    name: "Hugo Béquet",
    headline: "Conception logicielle, performance et systèmes",
    intro: "Étudiant en 3e année de BUT Informatique à l'IUT de Limoges (parcours Réalisation, conception et développement d'applications). Je travaille sur l'architecture logicielle, le bas niveau et l'optimisation de performances.",
    internship: {
        badge: "Stage de 16 semaines - 22 février au 12 juin 2027",
        title: "Stage de fin d'études - 16 semaines",
        headline: "Recherche de stage de 16 semaines - 22 fév. au 12 juin 2027",
        details:
            "Conception logicielle, développement backend / fullstack ou sujets exigeants en performance, systèmes et IA",
        duration: "16 semaines (22 février – 12 juin 2027)",
        startDate: "22 février 2027",
        type: "Stage de 3e année de BUT Informatique - Parcours RCDA (IUT de Limoges)",
        location: "Limoges / Chauray, France entière ou télétravail",
        mobility: "Permis B, véhiculé",
    },
    contactIntro:
        "Étudiant en 3e année de BUT Informatique à l'IUT de Limoges, je recherche un stage de fin d'études de 16 semaines du 22 février au 12 juin 2027 en conception logicielle, systèmes ou performance.",
    email: "bequet.hg@gmail.com",
    github: {
        url: "https://github.com/hbequet",
        handle: "github.com/hbequet",
        description: "Dépôts publics de mes projets personnels",
    },
    linkedin: {
        url: "https://www.linkedin.com/in/hgbequet",
        handle: "linkedin.com/in/hgbequet",
        description: "Parcours à l'IUT de Limoges, stage chez APEX Solutions et prise de contact",
    },
    footer: "Hugo Béquet - 3e année de BUT Informatique, IUT de Limoges",
};

export const educationList: EducationItem[] = [
    {
        degree: "BUT Informatique",
        school: "IUT de Limoges",
        period: "Sept. 2024 – Présent",
        details: "Parcours Réalisation, conception et développement d'applications",
        status: "3e année en cours",
    },
    {
        degree: "Baccalauréat Général",
        school: "Lycée Saint-André, Niort",
        period: "Sept. 2023 – Juin 2024",
        details: "Spécialités Mathématiques et Numérique et Sciences Informatiques (NSI)",
    },
];

export const experienceHighlight: ExperienceItem = {
    role: "Stagiaire Développeur Python",
    company: "APEX Solutions",
    location: "Cambes",
    period: "Avril – Juin 2026",
    duration: "10 semaines",
    status: "Stage de 2e année - terminé",
    projectId: "stage-apex-solutions",
    summary:
        "Développement en autonomie d'un MVP de simulateur physique en Python, après prise en main de la bibliographie scientifique en anglais.",
    highlights: [
        "Profilage de la pile d'appels (cProfile), refactoring architectural vers du Data-Oriented Design (AoS vers SoA avec NumPy) et vectorisation (SIMD) réduisant significativement le temps d'exécution.",
        "Mise en place d'un échantillonnage temporel adaptatif sur les phases critiques de la simulation.",
        "Intégration de solveurs numériques (SciPy solve_ivp) pour des équations différentielles et visualisation avec Panel.",
    ],
};

export const profileExtras = {
    languages: [
        { name: "Anglais", level: "Niveau B2 - courant technique" },
    ],
    softSkills: [
        "Capacité d'analyse",
        "Organisation et anticipation",
        "Autonomie",
        "Travail d'équipe",
    ],
    interests: [
        { name: "Culture japonaise", detail: "Langue et culture" },
        { name: "Jeux vidéo", detail: "Créativité, game design" },
    ],
};

export const navItems: NavItem[] = [
    { id: "presentation", label: "Présentation" },
    { id: "formations", label: "Parcours" },
    { id: "projets", label: "Projets" },
    { id: "technos", label: "Compétences" },
    { id: "blogs", label: "Articles" },
    { id: "contact", label: "Contact & Stage" },
];

export const simulatorModes: SimulatorMode[] = [
    {
        id: "soa",
        label: "SoA NumPy + SIMD",
        shortName: "SoA · SIMD",
        layoutLabel: "SoA (NumPy)",
        execLabel: "Vectorisé SIMD",
        stepLabel: "Adaptatif",
    },
    {
        id: "aos",
        label: "AoS Python initial",
        shortName: "AoS · Initial",
        layoutLabel: "AoS (Objets)",
        execLabel: "Boucle Python",
        stepLabel: "Pas fixe",
    },
    {
        id: "peak",
        label: "Zoom phase critique",
        shortName: "Phase critique",
        layoutLabel: "SoA (NumPy)",
        execLabel: "SciPy solve_ivp",
        stepLabel: "Pas resserré",
    },
];

export const projects: Project[] = [
    {
        id: "stage-apex-solutions",
        title: "MVP de simulateur physique en Python | Pro",
        cleanTitle: "MVP de simulateur physique en Python",
        type: "Pro",
        startYear: 2026,
        endYear: 2026,
        yearDisplay: "Avril – Juin 2026",
        kind: "Stage de 2e année (10 semaines) - APEX Solutions, Cambes",
        shortDesc:
            "Développement en autonomie d'un MVP de simulateur physique en Python : profilage cProfile, refactoring Data-Oriented Design (AoS vers SoA avec NumPy), vectorisation SIMD et solveurs SciPy.",
        categoryTag: "Python",
        tags: ["Python", "NumPy", "SciPy", "Panel", "cProfile", "Performance"],
        context:
            "Stagiaire Développeur Python chez APEX Solutions (Cambes) - Avril – Juin 2026 (10 semaines, terminé)",
        visibilityLabel: "Code privé (entreprise)",
        fullDescription:
            "Développement en autonomie d'un MVP de simulateur physique en Python, en s'appuyant sur la prise en main de la bibliographie scientifique en anglais. Le travail a porté sur l'architecture mémoire, l'optimisation des performances de calcul numérique et l'intégration de solveurs différentiels.",
        technicalDetails: [
            "Prise en main de la bibliographie scientifique en anglais et développement en autonomie d'un MVP de simulateur physique en Python.",
            "Profilage de la pile d'appels (cProfile) pour identifier précisément les goulots d'étranglement CPU.",
            "Refactoring architectural vers du Data-Oriented Design (AoS vers SoA avec NumPy) et vectorisation (SIMD) réduisant significativement le temps d'exécution.",
            "Échantillonnage temporel adaptatif sur les phases critiques afin de concilier précision numérique et coût de calcul.",
            "Intégration de solveurs numériques (SciPy solve_ivp) pour la résolution d'équations différentielles et visualisation interactive avec Panel.",
        ],
        views: [
            {
                tabTitle: "Profilage & Pipeline",
                type: "terminal",
                content: `$ python -m cProfile -s cumtime run_simulation.py
[Init] Chargement du modèle numérique...
[cProfile] Goulots identifiés : boucles Python & allocations AoS
[Refonte SoA + SIMD] Tableaux contigus NumPy activés
[Adaptive Step] Échantillonnage temporel adaptatif sur les phases critiques
[Solver] SciPy solve_ivp - résolution d'équations différentielles OK
[Result] Réduction significative du temps d'exécution validée`,
            },
            {
                tabTitle: "Extrait (SoA & Vectorisation)",
                type: "code",
                content: `# Passage d'une approche orientée objet (AoS) à une Structure of Arrays (SoA)
class SimulationStateSoA:
    def __init__(self, n_nodes: int):
        self.pos_x = np.zeros(n_nodes, dtype=np.float64)
        self.vel_x = np.zeros(n_nodes, dtype=np.float64)
        self.acc_x = np.zeros(n_nodes, dtype=np.float64)

def compute_forces_vectorized(state: SimulationStateSoA, k: float, damping: float):
    # Calcul vectorisé SIMD sur tableaux contigus en mémoire sans boucle Python
    dx = np.diff(state.pos_x, prepend=0.0)
    state.acc_x[:] = -k * dx - damping * state.vel_x`,
            },
            {
                tabTitle: "Étapes d'optimisation",
                type: "steps",
                steps: [
                    {
                        title: "1. Profilage avec cProfile",
                        desc: "Identification des goulots d'étranglement liés aux instanciations d'objets Python et aux boucles d'intégration.",
                    },
                    {
                        title: "2. Refonte Data-Oriented (AoS → SoA)",
                        desc: "Réorganisation des données en tableaux contigus NumPy pour exploiter le cache CPU et la vectorisation SIMD.",
                    },
                    {
                        title: "3. Échantillonnage adaptatif & SciPy",
                        desc: "Résolution d'équations différentielles via SciPy (solve_ivp) couplée à un échantillonnage temporel adaptatif sur les phases critiques.",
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
        startYear: 2025,
        endYear: 2027,
        yearDisplay: "2025 – 2027",
        kind: "SAÉ - Équipe agile (5 puis 10)",
        shortDesc:
            "Plateforme web fullstack (Java Spring Boot, Vue.js, MariaDB) pour la gestion des ressources administratives des enseignants de l'IUT de Limoges, menée sur 2 ans.",
        categoryTag: "Spring Boot / Vue.js",
        tags: ["Java", "Spring Boot", "Vue.js", "API REST", "MariaDB", "JUnit", "SonarQube"],
        context: "Projet académique (SAÉ) sur 2 ans - Développement backend et base de données en équipe agile (5 puis 10)",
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
        startYear: 2025,
        endYear: 2025,
        yearDisplay: "Juillet – Août 2025",
        kind: "Projet personnel (2 mois)",
        shortDesc:
            "Émulateur en C++17 d'un processeur 8-bit (16 registres, > 65 Mo de mémoire, IVT 255 entrées) avec assembleur sur mesure, tests GoogleTest et débogueur ImGui.",
        categoryTag: "C++17",
        tags: ["C++17", "xmake", "ImGui", "GoogleTest", "nlohmann_json"],
        context: "Projet personnel en autonomie - Juillet – Août 2025",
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
        title: "Reinforcement Learning - IA pour la Belote | Perso",
        cleanTitle: "RL - IA pour la Belote",
        type: "Perso",
        startYear: 2025,
        endYear: 2025,
        yearDisplay: "Août 2025",
        kind: "Projet personnel (1 mois)",
        shortDesc:
            "IA apprenant à jouer à la Belote par renforcement : moteur de règles en Rust exposé vers Python via Maturin (PyO3) et entraîné avec PyTorch.",
        categoryTag: "Rust / PyTorch",
        tags: ["Rust", "Python", "PyTorch", "Maturin"],
        context: "Projet personnel en autonomie - Août 2025",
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
[maturin] Built wheel for abi3 Python >= 3.10
[maturin] Installed rl_belote-0.1.0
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
        startYear: 2025,
        endYear: 2025,
        yearDisplay: "Avril – Juin 2025",
        kind: "Projet académique - Équipe de 4",
        shortDesc:
            "Application de bureau en Java et JavaFX pour jouer à une variante personnalisée du jeu de plateau Latice, structurée selon une architecture MVC testée sous JUnit.",
        categoryTag: "Java / JavaFX",
        tags: ["Java", "JavaFX", "JUnit", "MVC"],
        context: "Projet académique en équipe de 4 (développement fullstack) - Avril – Juin 2025",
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
        id: "gestion-projets-nosql",
        title: "Plateforme collaborative de gestion de projets (NoSQL) | Universitaire",
        cleanTitle: "Plateforme collaborative de gestion de projets (NoSQL)",
        type: "Universitaire",
        startYear: 2026,
        endYear: 2027,
        yearDisplay: "2026 – 2027",
        kind: "Projet académique (équipe de 14) - Développeur API",
        status: "En cours",
        shortDesc:
            "Plateforme web collaborative de gestion de projets sur architecture NoSQL hybride (MongoDB + seconde base NoSQL). Conception et développement de l'API REST (Node.js / Express.js), requêtes NoSQL complexes et documentation API.",
        categoryTag: "Node.js / NoSQL",
        tags: ["Node.js", "Express.js", "API REST", "MongoDB", "NoSQL", "JWT", "React"],
        context:
            "Projet académique (équipe de 14 étudiants) - Rôle : Développeur API (2026 – 2027, en cours)",
        visibilityLabel: "Code privé (en cours)",
        fullDescription:
            "Développement d'une plateforme web collaborative de gestion de projets (authentification JWT et rôles, gestion des projets/tâches, commentaires, tableau de bord, notifications/dépendances) reposant sur une architecture NoSQL hybride (MongoDB + seconde base NoSQL dédiée). Je suis en charge de la conception et du développement de l'API REST (Node.js / Express.js), des requêtes NoSQL complexes et de la documentation API en coordination avec les pôles BDD, sécurité et front-end React.",
        technicalDetails: [
            "Conception et développement de l'API REST (Node.js / Express.js) couvrant l'authentification JWT avec gestion des rôles, les projets, tâches, commentaires, tableau de bord et notifications/dépendances.",
            "Écriture de requêtes NoSQL complexes (pipelines d'agrégation, filtrage multi-critères) sur une architecture NoSQL hybride associant MongoDB et une seconde base NoSQL dédiée.",
            "Rédaction et maintien de la documentation API en coordination étroite avec les pôles base de données, sécurité et front-end React au sein d'une équipe de 14 étudiants.",
        ],
        views: [
            {
                tabTitle: "Architecture & Pôles (En cours)",
                type: "steps",
                steps: [
                    {
                        title: "API REST - Node.js / Express.js",
                        desc: "Conception des routes, contrôleurs, middlewares d'authentification JWT / RBAC et contrats d'API documentés pour le front-end React.",
                    },
                    {
                        title: "Architecture NoSQL hybride",
                        desc: "Stockage documentaire sous MongoDB (projets, tâches, commentaires) couplé à une seconde base NoSQL dédiée aux notifications et dépendances.",
                    },
                    {
                        title: "Coordination d'équipe (14 étudiants)",
                        desc: "Synchronisation continue avec les pôles BDD, sécurité et front-end React autour des schémas de données et de la documentation API.",
                    },
                ],
            },
            {
                tabTitle: "Extrait API Express & JWT",
                type: "code",
                content: `router.get(
  "/projects/:projectId/dashboard",
  authenticateJWT,
  requireRole(["ADMIN", "MEMBER"]),
  async (req, res, next) => {
    try {
      const stats = await projectService.getAggregatedDashboard(req.params.projectId);
      res.status(200).json(stats);
    } catch (err) {
      next(err);
    }
  }
);`,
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
        kind: "Projet personnel - Infrastructure & Auto-hébergement",
        shortDesc:
            "Serveur personnel auto-hébergé sous NixOS géré de manière déclarative via Nix Flakes, regroupant une dizaine de services modulaires sans collisions de ports.",
        categoryTag: "NixOS / IaC",
        tags: ["NixOS", "Nix", "Linux", "Docker", "Forgejo", "Pi-hole"],
        context: "Projet personnel - Administration système & configuration déclarative (Été 2026, maintenance continue)",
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

export function getProjectYears(project: Project): number[] {
    if (project.years && project.years.length > 0) {
        return Array.from(new Set(project.years)).sort((a, b) => b - a);
    }
    const end = project.endYear ?? project.startYear;
    const years: number[] = [];
    for (let y = project.startYear; y <= end; y++) {
        years.push(y);
    }
    return years;
}

export type YearWithCount = {
    year: number;
    count: number;
};

export const allProjectYears: YearWithCount[] = Array.from(
    new Set(projects.flatMap((p) => getProjectYears(p)))
)
    .sort((a, b) => b - a)
    .map((year) => ({
        year,
        count: projects.filter((p) => getProjectYears(p).includes(year)).length,
    }));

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
                desc: "Calcul scientifique, simulation physique, scripts et IA",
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
                name: "React",
                desc: "Front-end collaboratif (coordination API sur projet NoSQL)",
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
                desc: "Architecture NoSQL hybride et requêtes complexes (projet en cours)",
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
            tech: "API REST Node.js / Express & NoSQL",
            note: "Plateforme collaborative de gestion de projets (équipe de 14)",
        },
        {
            tech: "NixOS / IaC",
            note: "Maintenance continue du homelab",
        },
    ],
};

/* =================================================================
   ARTICLES DE BLOG (RETOURS D'EXPÉRIENCE TECHNIQUES)
================================================================== */
export const blogPosts: BlogPost[] = [
    {
        id: "rl-belote",
        slug: "ia-belote-rl",
        date: "28 nov. 2026",
        year: 2026,
        timestamp: new Date("2026-09-15").getTime(),
        readTime: "2 min de lecture",
        title: "Entraîner une IA à la Belote par Reinforcement Learning : Rust, PyTorch et amorçage heuristique",
        summary:
            "Comment coupler un moteur de jeu en Rust avec PyTorch via Maturin, et casser une boucle de blocage entre la phase d'enchères et la phase de jeu lors de l'entraînement.",
        tags: ["Rust", "Python", "PyTorch", "Maturin", "Reinforcement Learning"],
        project: "Reinforcement Learning - Belote",
        projectId: "rl-belote",
        content: `
            <h2>Contexte</h2>
            <p>
                L'objectif de ce projet personnel était de créer une intelligence artificielle capable d'apprendre de manière autonome à jouer à la <strong>Belote</strong> par apprentissage par renforcement (<em>Reinforcement Learning</em>).
            </p>
            <p>
                La Belote présente deux difficultés majeures pour du RL : le besoin de simuler un très grand nombre de parties rapidement, et le fait que le jeu se découpe en <strong>deux phases interdépendantes</strong> - la phase d'<strong>enchères</strong> (choisir de prendre ou passer) et la phase de <strong>jeu de la carte</strong>.
            </p>

            <h2>1. Architecture hybride : Rust pour la vitesse, Python pour l'IA</h2>
            <p>
                L'écosystème IA gravite autour de <strong>Python</strong> et <strong>PyTorch</strong>, mais exécuter des millions de tours de jeu dans un moteur pur Python devient rapidement un frein à l'entraînement.
            </p>
            <p>
                J'ai donc séparé le projet en deux briques :
            </p>
            <ul>
                <li><strong>Moteur de règles en Rust :</strong> gestion du paquet, distribution, règles légales de pose, comptage des points et simulation rapide des parties.</li>
                <li><strong>Pont natif avec <code>Maturin</code> (PyO3) :</strong> compilation du moteur Rust en module Python natif directement importable dans la boucle d'entraînement <strong>PyTorch</strong>.</li>
            </ul>
            <p>
                Cette architecture permet de combiner les performances mémoire et CPU de Rust pour la simulation avec la souplesse de PyTorch pour l'entraînement des modèles.
            </p>

            <h2>2. Le vrai blocage : le cercle vicieux entre enchères et jeu</h2>
            <p>
                Le problème le plus intéressant n'a pas été technique au sens du code, mais lié à la dynamique d'apprentissage.
            </p>
            <p>
                Dans une partie de Belote, la récompense finale dépend de la capacité à réaliser son contrat. Au démarrage de l'entraînement, deux modèles encore naïfs se sabotent mutuellement :
            </p>
            <ol>
                <li>Le modèle de <strong>jeu</strong> joue mal et fait chuter des contrats pourtant gagnables, ce qui envoie un signal négatif au modèle d'<strong>enchères</strong>.</li>
                <li>En retour, le modèle d'<strong>enchères</strong> apprend des décisions incohérentes (ou prend de mauvais contrats), ce qui empêche le modèle de <strong>jeu</strong> de recevoir des situations pertinentes et de progresser.</li>
            </ol>
            <p>
                Les deux modèles se pénalisaient en boucle, empêchant toute convergence satisfaisante.
            </p>

            <h2>3. Solution : l'amorçage par un modèle heuristique</h2>
            <p>
                Pour briser cette dépendance circulaire, j'ai découplé le début de l'apprentissage en introduisant un <strong>modèle heuristique</strong> pour la phase de jeu :
            </p>
            <ul>
                <li>Dans un premier temps, l'heuristique fournit un comportement de jeu stable et cohérent, ce qui permet au modèle d'<strong>enchères</strong> d'évaluer correctement la valeur d'une main sans être pénalisé par un jeu aléatoire.</li>
                <li>Une fois cette base stabilisée, l'entraînement complet permet aux deux modèles d'apprendre ensemble à jouer correctement.</li>
            </ul>

            <h2>Bilan</h2>
            <p>
                Ce projet m'a appris deux choses complémentaires : d'une part, la simplicité avec laquelle <strong>Rust</strong> peut accélérer un pipeline <strong>Python/PyTorch</strong> via <code>Maturin</code> ; d'autre part, qu'en <em>Reinforcement Learning</em>, la qualité du protocole d'entraînement et du découpage du problème compte autant que l'architecture du modèle lui-même.
            </p>
        `,
    },
    {
        id: "python-dod-numpy",
        slug: "optimisation-python-dod",
        date: "28 nov. 2026",
        year: 2026,
        timestamp: new Date("2026-07-01").getTime(),
        readTime: "2 min de lecture",
        title: "Optimiser le calcul scientifique en Python : profilage cProfile et Data-Oriented Design (AoS → SoA) avec NumPy et SciPy",
        summary:
            "Guide pédagogique sur le profilage de la pile d'appels avec cProfile et la transition d'une architecture orientée objet (AoS) vers un modèle Data-Oriented Design (SoA) vectorisé avec NumPy et SciPy.",
        tags: ["Python", "NumPy", "SciPy", "Data-Oriented Design", "Performance"],
        content: `
            <h2>Pourquoi un code de simulation Python devient vite lent</h2>
            <p>
                Lorsqu'on développe un simulateur numérique ou un outil de calcul scientifique en <strong>Python</strong>, l'approche naturelle consiste souvent à modéliser chaque entité ou état par un objet. Cette écriture facilite le prototypage, mais atteint rapidement ses limites dès que le nombre d'itérations ou de pas de temps augmente.
            </p>
            <p>
                L'enjeu devient alors d'optimiser le temps de calcul sans sacrifier la précision numérique sur les phases critiques de la simulation.
            </p>

            <h2>1. Mesurer avant d'optimiser avec <code>cProfile</code></h2>
            <p>
                Avant toute refonte architecturale, l'analyse de la pile d'appels avec <code>cProfile</code> permet de localiser objectivement où le temps CPU est consommé :
            </p>
            <ul>
                <li>Les boucles Python itérant sur des objets individuels génèrent un fort surcoût lié à l'interpréteur et au typage dynamique.</li>
                <li>Les accès mémoire dispersés (<em>pointer chasing</em>) dégradent l'utilisation du cache CPU et empêchent d'exploiter les routines compilées de <strong>NumPy</strong>.</li>
                <li>Un pas de temps uniforme impose un compromis défavorable entre une exécution lente (pas très fin sur toute la durée) et une précision insuffisante sur les transitions rapides.</li>
            </ul>

            <h2>2. Passer d'une architecture AoS au Data-Oriented Design (SoA)</h2>
            <p>
                Le levier d'optimisation le plus structurant consiste à repenser l'organisation des données en mémoire en adoptant un paradigme <strong>Data-Oriented Design (DoD)</strong> :
            </p>
            <ul>
                <li><strong>Avant (Array of Structures - AoS) :</strong> chaque entité ou état de calcul est encapsulé dans un objet distinct, ce qui fragmente les données en mémoire et impose des boucles côté interpréteur Python.</li>
                <li><strong>Après (Structure of Arrays - SoA) :</strong> les champs homogènes sont regroupés dans des tableaux contigus sous <strong>NumPy</strong>.</li>
            </ul>
            <p>
                Cette disposition contiguë améliore la localité du cache CPU et ouvre la voie à la <strong>vectorisation (SIMD)</strong> : les opérations arithmétiques critiques sont exécutées en bloc par les routines compilées en C de NumPy plutôt qu'élément par élément en Python.
            </p>

            <h2>3. Échantillonnage temporel adaptatif et solveurs SciPy</h2>
            <p>
                Pour concilier vitesse d'exécution et précision numérique, deux approches complètent efficacement la vectorisation :
            </p>
            <ul>
                <li><strong>Échantillonnage temporel adaptatif :</strong> au lieu d'appliquer une résolution maximale sur toute la durée simulée, le pas de temps se resserre dynamiquement sur les phases critiques et reste plus large sur les régimes stationnaires.</li>
                <li><strong>Solveurs numériques avec SciPy :</strong> l'intégration des équations différentielles s'appuie sur les solveurs éprouvés de <code>SciPy</code> (comme <code>solve_ivp</code>), qui gèrent automatiquement le contrôle d'erreur et l'adaptation du pas.</li>
            </ul>

            <h2>Enseignements clés</h2>
            <p>
                La combinaison du profilage avec <code>cProfile</code>, d'un refactoring mémoire vers le <strong>SoA</strong> avec <strong>NumPy</strong> et de l'utilisation des solveurs <strong>SciPy</strong> permet de réduire significativement les temps d'exécution tout en conservant un code lisible et fiable.
            </p>
            <p>
                En ingénierie logicielle orientée performance, les gains majeurs proviennent rarement de micro-optimisations syntaxiques, mais presque toujours de la manière dont les données sont structurées en mémoire et de la mesure rigoureuse des goulots d'étranglement.
            </p>
        `,
    },
    {
        id: "flapu2engine",
        slug: "emulateur-flapu2engine",
        date: "28 nov 2025",
        year: 2025,
        timestamp: new Date("2025-08-01").getTime(),
        readTime: "3 min de lecture",
        title: "Concevoir un émulateur de CPU 8-bit avec interruptions et débogueur en C++17",
        summary:
            "Comment j'ai conçu FlaPU2Engine, un émulateur de processeur 8-bit exécutant un langage d'assemblage sur-mesure, avec 23 ports d'E/S, une table d'interruptions et une interface de débogage temps réel.",
        tags: ["C++17", "Architecture système", "ImGui", "xmake", "GoogleTest"],
        project: "FlaPU2Engine",
        projectId: "flapu2engine",
        content: `
            <h2>Contexte</h2>
            <p>
                <strong>FlaPU2Engine</strong> est mon premier projet en <strong>C++17</strong>. L'objectif était de comprendre concrètement le fonctionnement interne d'un processeur en implémentant de zéro un émulateur capable d'exécuter un langage d'assemblage conçu sur-mesure (basé sur ma propre ISA).
            </p>
            <p>
                L'architecture virtuelle repose sur un CPU <strong>8-bit</strong> doté de <strong>16 registres</strong> (dont <code>r0</code>, un registre nul éternel valant toujours <code>0</code> quelle que soit la valeur qu'on tente d'y écrire) et d'une mémoire configurable pouvant dépasser <strong>65 Mo</strong>.
            </p>

            <h2>1. Un langage d'assemblage complet avec préprocesseur</h2>
            <p>
                Pour pouvoir écrire des programmes lisibles (Fibonacci, division, multiplication, dessin interactif au clavier), j'ai intégré une étape de prétraitement avant l'exécution :
            </p>
            <ul>
                <li><strong>Macros <code>define</code> :</strong> résolues via une table de hachage (<code>unordered_map</code>) lors du prétraitement.</li>
                <li><strong>Labels (<code>.nom_label</code>) :</strong> résolus en adresses de saut pour structurer des boucles et des fonctions (<code>CAL</code> / <code>RET</code>).</li>
                <li><strong>Résolution des ports :</strong> les noms lisibles des périphériques (<code>write_char</code>, <code>draw_rect</code>, <code>keyboard_input</code>) sont traduits en identifiants numériques (<code>p0</code> à <code>p22</code>).</li>
            </ul>

            <h2>2. Gérer 23 périphériques I/O sur un CPU 8-bit</h2>
            <p>
                Un processeur 8-bit manipule nativement des valeurs entre <code>0</code> et <code>255</code>, mais l'émulateur devait piloter des périphériques plus riches : un écran <strong>1280×720</strong> en RGB, un afficheur numérique 16 bits, un afficheur texte de 20 caractères, un générateur aléatoire, une file d'entrées clavier et un timer périodique.
            </p>
            <p>
                L'interaction passe par deux instructions dédiées - <code>PLD</code> (lecture d'un port vers un registre) et <code>PST</code> (écriture vers un port ou déclenchement d'une action) - avec deux choix clés :
            </p>
            <ul>
                <li><strong>Passage multi-registres :</strong> pour dépasser la limite 8 bits (coordonnées 16 bits, couleurs RGB ou durée du timer), un port accepte plusieurs registres combinés (par exemple <code>PST pixel_color [r1:r2:r3]</code> ou <code>PST input_timer_ms [r5:r6]</code>).</li>
                <li><strong>Double buffering logique :</strong> l'écriture de pixels, de rectangles ou de caractères s'effectue d'abord dans un tampon interne ; l'affichage n'est mis à jour qu'au déclenchement explicite du port <code>print_screen</code> / <code>print_chars</code>.</li>
            </ul>

            <h2>3. Table de vecteurs d'interruptions (IVT) et non-réentrance</h2>
            <p>
                La gestion des interruptions a été l'un des aspects les plus formateurs du projet. Le moteur dispose d'une <strong>Interrupt Vector Table (IVT)</strong> de <strong>255 entrées</strong>, associant chaque code d'interruption à l'adresse de sa routine (<code>ISR</code>) via l'instruction <code>IST</code>.
            </p>
            <p>
                Le code <code>0</code> est réservé au <strong>timer périodique</strong> (déclenché par défaut toutes les 1000 ms, configurable par programme). Pour éviter qu'une interruption n'en interrompe une autre et ne corrompe l'état d'exécution :
            </p>
            <ul>
                <li>L'instruction <code>INT</code> empile l'adresse de retour et <strong>désactive automatiquement le flag d'interruptions</strong>.</li>
                <li>Tant que ce flag est désactivé, toute nouvelle interruption (y compris le timer) est ignorée.</li>
                <li>L'instruction de retour <code>IRT</code> dépile l'adresse comme un <code>RET</code> classique tout en <strong>réactivant</strong> le flag d'interruptions.</li>
            </ul>

            <h2>4. Débogage visuel, tests unitaires et portabilité</h2>
            <p>
                Déboguer un programme assembleur uniquement dans un terminal devient vite pénible. J'ai donc intégré une interface <strong>ImGui</strong> qui expose en temps réel les registres, la mémoire, le compteur ordinal, les flags, le nombre d'instructions exécutées, le contrôle de la fréquence d'horloge (Run / Pause / Stop) ainsi que les écrans virtuels.
            </p>
            <p>
                Côté outillage, le projet utilise <strong><code>xmake</code></strong> pour gérer automatiquement les dépendances (<code>ImGui</code>, <code>nlohmann_json</code>, <code>tinyfiledialogs</code>), <strong><code>GoogleTest</code> (<code>gtest</code>)</strong> pour valider le comportement du moteur par tests unitaires, et a été compilé et testé sur deux environnements distincts : <strong>MSVC sous Windows</strong> et <strong>GCC sous Arch Linux</strong>.
            </p>

            <h2>Ce que ce projet m'a apporté</h2>
            <p>
                Concevoir un émulateur de bout en bout m'a donné une compréhension tangible du lien entre matériel et logiciel (pile d'appels, registres, interruptions, entrées/sorties) tout en m'imposant de structurer un projet C++17 propre, testable et portable dès mes débuts dans le langage.
            </p>
        `,
    },
];

export function getArticleByProjectId(projectId: string): BlogPost | undefined {
    return blogPosts.find((post) => post.projectId === projectId);
}

export function getArticleBySlug(slug: string): BlogPost | undefined {
    return blogPosts.find((post) => post.slug === slug);
}

// Détermination dynamique automatique des années de blog disponibles
export const allBlogYears: number[] = Array.from(
    new Set(blogPosts.map((b) => b.year))
).sort((a, b) => b - a);
