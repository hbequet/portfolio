import {
    projects,
    getProjectYears,
    blogPosts,
    getArticleByProjectId,
    getArticleBySlug,
    profile,
    simulatorModes,
    type Project,
    type ProjectView,
    type BlogPost,
    type ProjectType,
    type SimulatorMode,
} from "../data/portfolio";

const ARROW_UP_RIGHT_SVG = `<svg class="w-4 h-4 text-text-muted group-hover:text-text-primary transition-colors shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>`;
const ARROW_RIGHT_SM_SVG = `<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`;

/* =================================================================
   1. INSTRUMENT INTERACTIF — VISUALISATION AoS vs SoA & PAS ADAPTATIF
================================================================== */
function initSimulatorInstrument() {
    const canvas = document.getElementById("simCanvas") as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const modeLabel = document.getElementById("simModeLabel");
    const layoutEl = document.getElementById("simLayout");
    const execEl = document.getElementById("simExec");
    const stepEl = document.getElementById("simStep");
    const readoutEl = document.getElementById("simCursorReadout");
    const modeButtons = document.querySelectorAll<HTMLButtonElement>(".sim-mode-btn");

    let width = 0;
    let height = 0;
    let currentMode: SimulatorMode["id"] = "soa";
    let hoverNormX: number | null = null;
    let phase = 0;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function getPalette() {
        const styles = getComputedStyle(document.documentElement);
        return {
            accent: styles.getPropertyValue("--color-accent").trim() || "#38bdf8",
            textPrimary: styles.getPropertyValue("--color-text-primary").trim() || "#eef0f5",
            textMuted: styles.getPropertyValue("--color-text-muted").trim() || "#7a8296",
            borderSubtle: styles.getPropertyValue("--color-border-subtle").trim() || "rgba(238,240,245,0.08)",
            borderHover: styles.getPropertyValue("--color-border-hover").trim() || "rgba(238,240,245,0.18)",
            bgDeep: styles.getPropertyValue("--color-bg-deep").trim() || "#07080d",
        };
    }

    // Réponse transitoire amortie générique (signal normalisé pour illustrer l'échantillonnage adaptatif)
    function signalAt(t: number, drift = 0): number {
        const t0 = 0.42;
        if (t < t0) return 0;
        const dt = t - t0;
        const envelope = Math.exp(-dt * 0.72);
        const rise = 1 - Math.exp(-dt / 0.04);
        const osc = Math.cos(2 * Math.PI * 0.65 * dt + drift);
        return envelope * rise * (0.45 + 0.55 * osc);
    }

    function getTimeDomain(): [number, number] {
        return currentMode === "peak" ? [0.25, 1.15] : [0, 5.0];
    }

    function resizeCanvas() {
        if (!canvas || !canvas.parentElement) return;
        const rect = canvas.parentElement.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        width = rect.width;
        height = rect.height;
        canvas.width = Math.max(1, Math.floor(width * dpr));
        canvas.height = Math.max(1, Math.floor(height * dpr));
        ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function updateReadout(tVal: number, yVal: number) {
        if (!readoutEl) return;
        const tStr = tVal.toFixed(2).replace(".", ",");
        const yStr = yVal.toFixed(2).replace(".", ",");
        readoutEl.textContent = `t = ${tStr} s · y(t) = ${yStr}`;
    }

    function drawFrame() {
        if (!ctx || width <= 0 || height <= 0) return;

        const palette = getPalette();
        const padLeft = 40;
        const padRight = 16;
        const padTop = 28;
        const padBottom = 28;
        const plotW = Math.max(1, width - padLeft - padRight);
        const plotH = Math.max(1, height - padTop - padBottom);

        const [tMin, tMax] = getTimeDomain();
        const yMin = -0.3;
        const yMax = 1.15;

        const xOf = (t: number) => padLeft + ((t - tMin) / (tMax - tMin)) * plotW;
        const yOf = (val: number) => padTop + (1 - (val - yMin) / (yMax - yMin)) * plotH;

        ctx.clearRect(0, 0, width, height);

        // Grille discrète
        ctx.strokeStyle = palette.borderSubtle;
        ctx.lineWidth = 1;
        const yTicks = [0, 0.5, 1.0];
        ctx.font = "11px 'IBM Plex Mono', monospace";
        ctx.fillStyle = palette.textMuted;
        ctx.textAlign = "right";
        ctx.textBaseline = "middle";

        for (const yTick of yTicks) {
            const y = Math.round(yOf(yTick)) + 0.5;
            ctx.beginPath();
            ctx.moveTo(padLeft, y);
            ctx.lineTo(width - padRight, y);
            ctx.stroke();
            ctx.fillText(`${yTick.toFixed(1).replace(".", ",")}`, padLeft - 8, y);
        }

        // Ligne de base y = 0 légèrement plus marquée
        const yZero = Math.round(yOf(0)) + 0.5;
        ctx.strokeStyle = palette.borderHover;
        ctx.beginPath();
        ctx.moveTo(padLeft, yZero);
        ctx.lineTo(width - padRight, yZero);
        ctx.stroke();

        // Repères temporels horizontaux
        ctx.textAlign = "center";
        ctx.textBaseline = "top";
        const xSteps = 4;
        for (let i = 0; i <= xSteps; i++) {
            const tVal = tMin + (i / xSteps) * (tMax - tMin);
            const x = Math.round(xOf(tVal)) + 0.5;
            ctx.strokeStyle = palette.borderSubtle;
            ctx.beginPath();
            ctx.moveTo(x, padTop);
            ctx.lineTo(x, height - padBottom);
            ctx.stroke();
            ctx.fillStyle = palette.textMuted;
            ctx.fillText(`${tVal.toFixed(1).replace(".", ",")} s`, x, height - padBottom + 8);
        }

        // Étiquette d'axe Y
        ctx.textAlign = "left";
        ctx.textBaseline = "top";
        ctx.fillStyle = palette.textMuted;
        ctx.fillText("y(t) [u.a.]", padLeft, 8);

        const drift = prefersReducedMotion ? 0 : Math.sin(phase) * 0.08;

        // Tracé de référence AoS (pas fixe grossier)
        if (currentMode === "aos") {
            const coarseSteps = 22;
            ctx.strokeStyle = palette.textMuted;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let i = 0; i <= coarseSteps; i++) {
                const t = tMin + (i / coarseSteps) * (tMax - tMin);
                const val = signalAt(t, drift);
                const x = xOf(t);
                const y = yOf(val);
                if (i === 0) ctx.moveTo(x, y);
                else {
                    const prevT = tMin + ((i - 1) / coarseSteps) * (tMax - tMin);
                    ctx.lineTo(x, yOf(signalAt(prevT, drift)));
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();

            // Points d'échantillonnage grossiers
            ctx.fillStyle = palette.textPrimary;
            for (let i = 0; i <= coarseSteps; i++) {
                const t = tMin + (i / coarseSteps) * (tMax - tMin);
                const x = xOf(t);
                const y = yOf(signalAt(t, drift));
                ctx.beginPath();
                ctx.arc(x, y, 2, 0, Math.PI * 2);
                ctx.fill();
            }
        } else {
            // Tracé vectorisé SoA / Phase critique haute précision
            const samples = 240;
            ctx.strokeStyle = palette.accent;
            ctx.lineWidth = 1.75;
            ctx.beginPath();
            for (let i = 0; i <= samples; i++) {
                const t = tMin + (i / samples) * (tMax - tMin);
                const val = signalAt(t, drift);
                const x = xOf(t);
                const y = yOf(val);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Marqueurs d'échantillonnage adaptatif sur la phase critique
            const peakStart = 0.42;
            const peakEnd = currentMode === "peak" ? 0.96 : 0.78;
            const stepDt = currentMode === "peak" ? 0.035 : 0.045;
            ctx.fillStyle = palette.textPrimary;
            for (let t = peakStart; t <= peakEnd; t += stepDt) {
                if (t < tMin || t > tMax) continue;
                const x = xOf(t);
                const y = yOf(signalAt(t, drift));
                ctx.beginPath();
                ctx.arc(x, y, currentMode === "peak" ? 2.5 : 1.75, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        // Curseur interactif au survol (ou repère fixe sur la phase critique par défaut)
        const activeT =
            hoverNormX !== null
                ? tMin + Math.max(0, Math.min(1, hoverNormX)) * (tMax - tMin)
                : 0.52;
        const activeY = signalAt(activeT, drift);
        const cx = xOf(activeT);
        const cy = yOf(activeY);

        ctx.strokeStyle = palette.borderHover;
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(cx, padTop);
        ctx.lineTo(cx, height - padBottom);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = currentMode === "aos" ? palette.textPrimary : palette.accent;
        ctx.beginPath();
        ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
        ctx.fill();

        updateReadout(activeT, activeY);
    }

    function applyMode(modeId: SimulatorMode["id"]) {
        currentMode = modeId;
        const meta = simulatorModes.find((m) => m.id === modeId) ?? simulatorModes[0];
        if (modeLabel) modeLabel.textContent = meta.label;
        if (layoutEl) layoutEl.textContent = meta.layoutLabel;
        if (execEl) {
            execEl.textContent = meta.execLabel;
            execEl.className =
                modeId === "aos"
                    ? "mt-1 font-mono text-sm sm:text-base font-medium text-text-muted"
                    : "mt-1 font-mono text-sm sm:text-base font-medium text-accent";
        }
        if (stepEl) stepEl.textContent = meta.stepLabel;

        modeButtons.forEach((btn) => {
            const active = btn.getAttribute("data-sim-mode") === modeId;
            btn.className = active
                ? "sim-mode-btn px-2.5 h-7 rounded text-xs font-mono transition-colors cursor-pointer bg-surface-raised text-text-primary font-medium"
                : "sim-mode-btn px-2.5 h-7 rounded text-xs font-mono transition-colors cursor-pointer text-text-muted hover:text-text-primary";
        });

        drawFrame();
    }

    modeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const mode = btn.getAttribute("data-sim-mode") as SimulatorMode["id"] | null;
            if (mode) applyMode(mode);
        });
    });

    canvas.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        const padLeft = 40;
        const padRight = 16;
        const plotW = Math.max(1, rect.width - padLeft - padRight);
        hoverNormX = (e.clientX - rect.left - padLeft) / plotW;
        drawFrame();
    });

    canvas.addEventListener("mouseleave", () => {
        hoverNormX = null;
        drawFrame();
    });

    function animate() {
        if (!prefersReducedMotion) {
            phase += 0.015;
            drawFrame();
            requestAnimationFrame(animate);
        }
    }

    window.addEventListener("resize", () => {
        resizeCanvas();
        drawFrame();
    });

    // Redessiner proprement lors du changement de thème
    const themeObserver = new MutationObserver(() => drawFrame());
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    resizeCanvas();
    applyMode("soa");
    if (!prefersReducedMotion) {
        requestAnimationFrame(animate);
    }
}

/* =================================================================
   2. RECHERCHE, SÉLECTION PAR TECHNO & FILTRES DES PROJETS
================================================================== */
let selectedType: "Tous" | ProjectType = "Tous";
const selectedYears = new Set<number>();
let sortOrder: "desc" | "asc" = "desc";
const selectedTechs = new Set<string>();
let searchQuery = "";

function setupProjectFilters() {
    const projectsGrid = document.getElementById("projectsGrid");
    const searchInput = document.getElementById("searchInput") as HTMLInputElement | null;
    const clearSearch = document.getElementById("clearSearch");
    const projectCountText = document.getElementById("projectCountText");
    const typeButtons = document.querySelectorAll<HTMLButtonElement>(".type-filter-btn");
    const sortYearBtn = document.getElementById("sortYearBtn");
    const sortYearLabel = document.getElementById("sortYearLabel");

    const yearDropdownWrapper = document.getElementById("yearDropdownWrapper");
    const yearDropdownTrigger = document.getElementById("yearDropdownTrigger");
    const yearDropdownMenu = document.getElementById("yearDropdownMenu");
    const yearDropdownChevron = document.getElementById("yearDropdownChevron");
    const yearDropdownLabel = document.getElementById("yearDropdownLabel");
    const yearSelectedCountText = document.getElementById("yearSelectedCountText");
    const clearYearsBtn = document.getElementById("clearYearsBtn");
    const yearCheckboxes = document.querySelectorAll<HTMLInputElement>(".year-checkbox");

    const techDropdownWrapper = document.getElementById("techDropdownWrapper");
    const techDropdownTrigger = document.getElementById("techDropdownTrigger");
    const techDropdownMenu = document.getElementById("techDropdownMenu");
    const techDropdownChevron = document.getElementById("techDropdownChevron");
    const techDropdownLabel = document.getElementById("techDropdownLabel");
    const techSelectedCountText = document.getElementById("techSelectedCountText");
    const clearTechsBtn = document.getElementById("clearTechsBtn");
    const techCheckboxes = document.querySelectorAll<HTMLInputElement>(".tech-checkbox");

    if (!projectsGrid || !projectCountText) return;

    function updateYearSelectUI() {
        const count = selectedYears.size;

        if (yearDropdownLabel) {
            if (count === 0) {
                yearDropdownLabel.textContent = "Toutes";
            } else if (count === 1) {
                yearDropdownLabel.textContent = Array.from(selectedYears)[0].toString();
            } else {
                yearDropdownLabel.textContent = `${count} sélectionnées`;
            }
        }

        if (yearSelectedCountText) {
            if (count === 0) {
                yearSelectedCountText.textContent = "Toutes les années";
            } else {
                yearSelectedCountText.textContent = `${count} cochée${count > 1 ? "s" : ""}`;
            }
        }

        if (clearYearsBtn) {
            clearYearsBtn.classList.toggle("hidden", count === 0);
        }

        yearCheckboxes.forEach((cb) => {
            const item = cb.closest(".year-dropdown-item");
            if (item) {
                if (cb.checked) {
                    item.classList.add("text-text-primary", "font-medium", "bg-surface-raised");
                    item.classList.remove("text-text-secondary");
                } else {
                    item.classList.remove("text-text-primary", "font-medium", "bg-surface-raised");
                    item.classList.add("text-text-secondary");
                }
            }
        });
    }

    function toggleYearDropdown(forceClose = false) {
        if (!yearDropdownMenu || !yearDropdownChevron || !yearDropdownTrigger) return;
        const isOpen = !yearDropdownMenu.classList.contains("hidden");

        if (isOpen || forceClose) {
            yearDropdownMenu.classList.add("hidden");
            yearDropdownChevron.classList.remove("rotate-180");
            yearDropdownTrigger.setAttribute("aria-expanded", "false");
        } else {
            yearDropdownMenu.classList.remove("hidden");
            yearDropdownChevron.classList.add("rotate-180");
            yearDropdownTrigger.setAttribute("aria-expanded", "true");
        }
    }

    function updateTechSelectUI() {
        const count = selectedTechs.size;

        if (techDropdownLabel) {
            if (count === 0) {
                techDropdownLabel.textContent = "Toutes";
            } else if (count === 1) {
                techDropdownLabel.textContent = Array.from(selectedTechs)[0];
            } else {
                techDropdownLabel.textContent = `${count} sélectionnées`;
            }
        }

        if (techSelectedCountText) {
            if (count === 0) {
                techSelectedCountText.textContent = "Toutes les technologies";
            } else {
                techSelectedCountText.textContent = `${count} cochée${count > 1 ? "s" : ""}`;
            }
        }

        if (clearTechsBtn) {
            clearTechsBtn.classList.toggle("hidden", count === 0);
        }

        techCheckboxes.forEach((cb) => {
            const item = cb.closest(".tech-dropdown-item");
            if (item) {
                if (cb.checked) {
                    item.classList.add("text-text-primary", "font-medium", "bg-surface-raised");
                    item.classList.remove("text-text-secondary");
                } else {
                    item.classList.remove("text-text-primary", "font-medium", "bg-surface-raised");
                    item.classList.add("text-text-secondary");
                }
            }
        });
    }

    function toggleTechDropdown(forceClose = false) {
        if (!techDropdownMenu || !techDropdownChevron || !techDropdownTrigger) return;
        const isOpen = !techDropdownMenu.classList.contains("hidden");

        if (isOpen || forceClose) {
            techDropdownMenu.classList.add("hidden");
            techDropdownChevron.classList.remove("rotate-180");
            techDropdownTrigger.setAttribute("aria-expanded", "false");
        } else {
            techDropdownMenu.classList.remove("hidden");
            techDropdownChevron.classList.add("rotate-180");
            techDropdownTrigger.setAttribute("aria-expanded", "true");
        }
    }

    if (yearDropdownTrigger) {
        yearDropdownTrigger.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleTechDropdown(true);
            toggleYearDropdown();
        });
    }

    if (techDropdownTrigger) {
        techDropdownTrigger.addEventListener("click", (e) => {
            e.stopPropagation();
            toggleYearDropdown(true);
            toggleTechDropdown();
        });
    }

    document.addEventListener("click", (e) => {
        if (yearDropdownWrapper && !yearDropdownWrapper.contains(e.target as Node)) {
            toggleYearDropdown(true);
        }
        if (techDropdownWrapper && !techDropdownWrapper.contains(e.target as Node)) {
            toggleTechDropdown(true);
        }
    });

    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") {
            toggleYearDropdown(true);
            toggleTechDropdown(true);
        }
    });

    function renderProjectsGrid() {
        if (!projectsGrid || !projectCountText) return;
        const q = searchQuery.trim().toLowerCase();

        const filtered = projects.filter((p) => {
            const matchesType = selectedType === "Tous" || p.type === selectedType;

            let matchesYear = true;
            if (selectedYears.size > 0) {
                matchesYear = getProjectYears(p).some((y) => selectedYears.has(y));
            }

            let matchesTechs = true;
            if (selectedTechs.size > 0) {
                matchesTechs = p.tags.some((t) => selectedTechs.has(t));
            }

            const matchesSearch =
                !q ||
                p.title.toLowerCase().includes(q) ||
                p.cleanTitle.toLowerCase().includes(q) ||
                p.shortDesc.toLowerCase().includes(q) ||
                p.kind.toLowerCase().includes(q) ||
                p.tags.some((t) => t.toLowerCase().includes(q));

            return matchesType && matchesYear && matchesTechs && matchesSearch;
        });

        filtered.sort((a, b) => {
            const aYear = a.endYear ?? a.startYear;
            const bYear = b.endYear ?? b.startYear;
            if (sortOrder === "desc") {
                return bYear - aYear || b.startYear - a.startYear;
            } else {
                return aYear - bYear || a.startYear - b.startYear;
            }
        });

        projectCountText.textContent = `${filtered.length} réalisation${
            filtered.length > 1 ? "s" : ""
        } affichée${filtered.length > 1 ? "s" : ""}`;

        if (filtered.length === 0) {
            projectsGrid.innerHTML = `
                <div class="col-span-full surface-card p-8 text-center space-y-3">
                    <p class="text-sm text-text-secondary">Aucun projet ne correspond aux critères sélectionnés</p>
                    <button id="resetAllFiltersBtn" type="button" class="btn-primary h-9 px-4 text-xs cursor-pointer">
                        Réinitialiser les filtres
                    </button>
                </div>
            `;
            const resetBtn = document.getElementById("resetAllFiltersBtn");
            if (resetBtn) {
                resetBtn.addEventListener("click", () => {
                    selectedType = "Tous";
                    selectedYears.clear();
                    selectedTechs.clear();
                    searchQuery = "";
                    if (searchInput) searchInput.value = "";
                    clearSearch?.classList.add("hidden");

                    typeButtons.forEach((b) => {
                        const isAll = b.getAttribute("data-type") === "Tous";
                        b.className = isAll
                            ? "type-filter-btn px-2.5 h-7 rounded text-xs font-mono transition-colors cursor-pointer bg-surface-raised text-text-primary font-medium"
                            : "type-filter-btn px-2.5 h-7 rounded text-xs font-mono transition-colors cursor-pointer text-text-muted hover:text-text-primary";
                    });

                    yearCheckboxes.forEach((cb) => (cb.checked = false));
                    updateYearSelectUI();
                    toggleYearDropdown(true);

                    techCheckboxes.forEach((cb) => (cb.checked = false));
                    updateTechSelectUI();
                    toggleTechDropdown(true);
                    renderProjectsGrid();
                });
            }
            return;
        }

        projectsGrid.innerHTML = filtered
            .map((proj) => {
                const linkedArticle = getArticleByProjectId(proj.id);
                return `
            <article
                data-proj-id="${proj.id}"
                class="project-card surface-card surface-card-interactive p-5 flex flex-col justify-between gap-4 cursor-pointer group"
            >
                <div class="space-y-3">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-xs font-mono text-accent font-medium">
                                ${proj.type}
                            </span>
                            <span class="text-text-muted text-xs">·</span>
                            <span class="text-xs font-mono text-text-muted tabular-nums">
                                ${proj.yearDisplay}
                            </span>
                            ${
                                proj.status
                                    ? `<span class="px-2 py-0.5 rounded bg-positive-soft border border-positive-border text-xs font-mono text-positive">${proj.status}</span>`
                                    : ""
                            }
                        </div>
                        ${ARROW_UP_RIGHT_SVG}
                    </div>

                    <div class="space-y-1">
                        <h3 class="text-base font-medium text-text-primary group-hover:underline underline-offset-4">
                            ${proj.cleanTitle}
                        </h3>
                        <p class="text-xs font-mono text-text-muted">
                            ${proj.kind}
                        </p>
                    </div>

                    <p class="text-sm text-text-secondary leading-5">
                        ${proj.shortDesc}
                    </p>
                </div>

                <div class="space-y-2.5 pt-3 border-t border-border-divider">
                    <div class="flex flex-wrap gap-1.5">
                        ${proj.tags
                            .map(
                                (tag) => `
                            <span class="px-2 py-0.5 rounded bg-surface-raised border border-border-subtle font-mono text-xs text-text-secondary">
                                ${tag}
                            </span>
                        `
                            )
                            .join("")}
                    </div>
                    ${
                        linkedArticle
                            ? `<button type="button" data-open-article="${linkedArticle.id}" class="open-project-article-btn inline-flex items-center gap-1.5 text-xs font-mono text-accent hover:underline underline-offset-4 cursor-pointer"><span>Lire l'article</span>${ARROW_RIGHT_SM_SVG}</button>`
                            : ""
                    }
                </div>
            </article>
        `;
            })
            .join("");

        projectsGrid.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
            card.addEventListener("click", () => {
                const projId = card.getAttribute("data-proj-id");
                const project = projects.find((p) => p.id === projId);
                if (project) openProjectPopup(project);
            });
        });

        projectsGrid.querySelectorAll<HTMLElement>(".open-project-article-btn").forEach((btn) => {
            btn.addEventListener("click", (e) => {
                e.stopPropagation();
                const articleId = btn.getAttribute("data-open-article");
                const post = blogPosts.find((b) => b.id === articleId);
                if (post) openBlogPopup(post);
            });
        });
    }

    typeButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const type = btn.getAttribute("data-type") as "Tous" | ProjectType | null;
            if (!type) return;
            selectedType = type;
            typeButtons.forEach((b) => {
                const active = b.getAttribute("data-type") === selectedType;
                b.className = active
                    ? "type-filter-btn px-2.5 h-7 rounded text-xs font-mono transition-colors cursor-pointer bg-surface-raised text-text-primary font-medium"
                    : "type-filter-btn px-2.5 h-7 rounded text-xs font-mono transition-colors cursor-pointer text-text-muted hover:text-text-primary";
            });
            renderProjectsGrid();
        });
    });

    yearCheckboxes.forEach((cb) => {
        cb.addEventListener("change", () => {
            const yr = parseInt(cb.value, 10);
            if (Number.isNaN(yr)) return;
            if (cb.checked) {
                selectedYears.add(yr);
            } else {
                selectedYears.delete(yr);
            }
            updateYearSelectUI();
            renderProjectsGrid();
        });
    });

    if (clearYearsBtn) {
        clearYearsBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            selectedYears.clear();
            yearCheckboxes.forEach((cb) => (cb.checked = false));
            updateYearSelectUI();
            renderProjectsGrid();
        });
    }

    if (sortYearBtn && sortYearLabel) {
        sortYearBtn.addEventListener("click", () => {
            sortOrder = sortOrder === "desc" ? "asc" : "desc";
            sortYearLabel.textContent = sortOrder === "desc" ? "Récent" : "Ancien";
            renderProjectsGrid();
        });
    }

    techCheckboxes.forEach((cb) => {
        cb.addEventListener("change", () => {
            const val = cb.value;
            if (cb.checked) {
                selectedTechs.add(val);
            } else {
                selectedTechs.delete(val);
            }
            updateTechSelectUI();
            renderProjectsGrid();
        });
    });

    if (clearTechsBtn) {
        clearTechsBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            selectedTechs.clear();
            techCheckboxes.forEach((cb) => (cb.checked = false));
            updateTechSelectUI();
            renderProjectsGrid();
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            searchQuery = (e.target as HTMLInputElement).value;
            clearSearch?.classList.toggle("hidden", searchQuery.length === 0);
            renderProjectsGrid();
        });
    }

    if (clearSearch) {
        clearSearch.addEventListener("click", () => {
            searchQuery = "";
            if (searchInput) searchInput.value = "";
            clearSearch.classList.add("hidden");
            renderProjectsGrid();
        });
    }

    projectsGrid.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
        card.addEventListener("click", () => {
            const projId = card.getAttribute("data-proj-id");
            const project = projects.find((p) => p.id === projId);
            if (project) openProjectPopup(project);
        });
    });

    projectsGrid.querySelectorAll<HTMLElement>(".open-project-article-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.stopPropagation();
            const articleId = btn.getAttribute("data-open-article");
            const post = blogPosts.find((b) => b.id === articleId);
            if (post) openBlogPopup(post);
        });
    });

    document.querySelectorAll<HTMLElement>("[data-open-project]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const projId = btn.getAttribute("data-open-project");
            const project = projects.find((p) => p.id === projId);
            if (project) openProjectPopup(project);
        });
    });

    document.querySelectorAll<HTMLButtonElement>(".tech-row").forEach((btn) => {
        btn.addEventListener("click", () => {
            const filterTag = btn.getAttribute("data-filter");
            if (!filterTag) return;

            let targetCheckbox: HTMLInputElement | null = null;
            techCheckboxes.forEach((cb) => {
                if (cb.value.toLowerCase() === filterTag.toLowerCase()) {
                    targetCheckbox = cb;
                }
            });

            if (targetCheckbox) {
                selectedTechs.clear();
                techCheckboxes.forEach((cb) => (cb.checked = false));
                (targetCheckbox as HTMLInputElement).checked = true;
                selectedTechs.add((targetCheckbox as HTMLInputElement).value);
                updateTechSelectUI();
                renderProjectsGrid();
            } else {
                searchQuery = filterTag;
                if (searchInput) searchInput.value = filterTag;
                clearSearch?.classList.remove("hidden");
                renderProjectsGrid();
            }

            document.getElementById("projets")?.scrollIntoView({ behavior: "smooth" });
        });
    });

    updateYearSelectUI();
    updateTechSelectUI();
}

/* =================================================================
   3. GESTION DES ARTICLES DE BLOG
================================================================== */
let activeBlogYear = "Toutes";
let blogSortOrder: "desc" | "asc" = "desc";

function setupBlogPosts() {
    const blogsList = document.getElementById("blogsList");
    const blogCountText = document.getElementById("blogCountText");
    const blogYearButtons = document.querySelectorAll<HTMLButtonElement>(".blog-year-btn");
    const sortBlogDateBtn = document.getElementById("sortBlogDateBtn");
    const sortBlogDateLabel = document.getElementById("sortBlogDateLabel");

    function renderBlogsList() {
        if (!blogsList) return;

        const filtered = blogPosts.filter((post) => {
            if (activeBlogYear === "Toutes") return true;
            return post.year === parseInt(activeBlogYear, 10);
        });

        filtered.sort((a, b) => {
            return blogSortOrder === "desc" ? b.timestamp - a.timestamp : a.timestamp - b.timestamp;
        });

        if (blogCountText) {
            blogCountText.textContent = `${filtered.length} article${
                filtered.length > 1 ? "s" : ""
            } affiché${filtered.length > 1 ? "s" : ""}`;
        }

        if (filtered.length === 0) {
            blogsList.innerHTML = `
                <div class="py-8 text-center text-sm text-text-muted">
                    Aucun article pour cette année
                </div>
            `;
            return;
        }

        blogsList.innerHTML = filtered
            .map(
                (post) => `
            <article
                data-blog-id="${post.id}"
                class="blog-row py-4 px-3 hover:bg-surface transition-colors cursor-pointer group flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 sm:gap-8"
            >
                <div class="space-y-1.5 max-w-2xl">
                    <h3 class="text-base font-medium text-text-primary group-hover:underline underline-offset-4">
                        ${post.title}
                    </h3>
                    <p class="text-sm text-text-secondary leading-5">
                        ${post.summary}
                    </p>
                    <div class="flex flex-wrap gap-1.5 pt-1">
                        ${post.tags
                            .map(
                                (tag) => `
                            <span class="px-2 py-0.5 rounded bg-surface-raised border border-border-subtle font-mono text-xs text-text-muted">
                                ${tag}
                            </span>
                        `
                            )
                            .join("")}
                    </div>
                </div>

                <div class="flex sm:flex-col sm:items-end justify-between gap-1 shrink-0 text-xs font-mono tabular-nums">
                    <span class="text-text-secondary">${post.date}</span>
                    <span class="text-text-muted">${post.readTime}</span>
                </div>
            </article>
        `
            )
            .join("");

        blogsList.querySelectorAll<HTMLElement>(".blog-row").forEach((row) => {
            row.addEventListener("click", () => {
                const id = row.getAttribute("data-blog-id");
                const post = blogPosts.find((b) => b.id === id);
                if (post) openBlogPopup(post);
            });
        });
    }

    blogYearButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const yr = btn.getAttribute("data-blog-year");
            if (!yr) return;
            activeBlogYear = yr;

            blogYearButtons.forEach((b) => {
                const isSelected = b.getAttribute("data-blog-year") === activeBlogYear;
                b.className = isSelected
                    ? "blog-year-btn px-2.5 h-7 rounded text-xs font-mono transition-colors cursor-pointer bg-surface-raised text-text-primary font-medium tabular-nums"
                    : "blog-year-btn px-2.5 h-7 rounded text-xs font-mono transition-colors cursor-pointer text-text-muted hover:text-text-primary tabular-nums";
            });

            renderBlogsList();
        });
    });

    if (sortBlogDateBtn && sortBlogDateLabel) {
        sortBlogDateBtn.addEventListener("click", () => {
            blogSortOrder = blogSortOrder === "desc" ? "asc" : "desc";
            sortBlogDateLabel.textContent =
                blogSortOrder === "desc" ? "Plus récents" : "Plus anciens";
            renderBlogsList();
        });
    }

    document.querySelectorAll<HTMLElement>(".blog-row").forEach((row) => {
        row.addEventListener("click", () => {
            const id = row.getAttribute("data-blog-id");
            const post = blogPosts.find((b) => b.id === id);
            if (post) openBlogPopup(post);
        });
    });
}

/* =================================================================
   4. GESTION DE LA MODALE
================================================================== */
const modalBackdrop = document.getElementById("modalBackdrop");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalContent = document.getElementById("modalContent");
const closeModalBtn = document.getElementById("closeModalBtn");
const copyArticleLinkBtn = document.getElementById("copyArticleLinkBtn");
const copyArticleLinkLabel = document.getElementById("copyArticleLinkLabel");

let activeArticleSlug: string | null = null;
let copyLinkFeedbackTimer: number | null = null;

function buildArticleShareUrl(slug: string): string {
    const url = new URL(window.location.href);
    url.searchParams.set("article", slug);
    url.hash = "";
    return url.toString();
}

function setArticleUrlParam(slug: string, method: "pushState" | "replaceState" = "pushState") {
    const url = new URL(window.location.href);
    if (url.searchParams.get("article") === slug) return;
    url.searchParams.set("article", slug);
    window.history[method]({ articleSlug: slug }, "", `${url.pathname}${url.search}${url.hash}`);
}

function clearArticleUrlParam(method: "pushState" | "replaceState" = "pushState") {
    const url = new URL(window.location.href);
    if (!url.searchParams.has("article")) return;
    url.searchParams.delete("article");
    window.history[method](null, "", `${url.pathname}${url.search}${url.hash}`);
}

function resetCopyArticleLinkButton() {
    if (copyLinkFeedbackTimer !== null) {
        window.clearTimeout(copyLinkFeedbackTimer);
        copyLinkFeedbackTimer = null;
    }
    if (copyArticleLinkLabel) {
        copyArticleLinkLabel.textContent = "Copier le lien";
    }
    if (copyArticleLinkBtn) {
        copyArticleLinkBtn.classList.remove("text-positive", "border-positive-border");
        copyArticleLinkBtn.classList.add("text-text-secondary", "border-border-subtle");
    }
}

function setCopyArticleLinkButtonVisible(visible: boolean) {
    if (!copyArticleLinkBtn) return;
    copyArticleLinkBtn.classList.toggle("hidden", !visible);
    copyArticleLinkBtn.classList.toggle("inline-flex", visible);
}

function renderProjectVisual(view: ProjectView) {
    if (view.type === "terminal" || view.type === "code") {
        const safeCode = (view.content || "").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        return `
            <div class="rounded-xl bg-bg-deep border border-border-subtle overflow-hidden">
                <div class="px-4 h-10 bg-bg border-b border-border-subtle flex items-center justify-between">
                    <span class="text-xs font-mono text-text-secondary">${view.tabTitle}</span>
                    <span class="text-xs font-mono text-text-muted">${
                        view.type === "code" ? "Extrait source" : "Sortie console"
                    }</span>
                </div>
                <pre class="p-5 font-mono text-xs sm:text-[13px] leading-6 text-text-primary overflow-x-auto"><code>${safeCode}</code></pre>
            </div>
        `;
    } else {
        const steps = view.steps || [];
        return `
            <div class="rounded-xl bg-bg-deep border border-border-subtle p-5 space-y-4">
                <div class="text-xs font-mono text-text-secondary border-b border-border-divider pb-3">
                    ${view.tabTitle}
                </div>
                <div class="grid grid-cols-1 gap-3">
                    ${steps
                        .map(
                            (st) => `
                        <div class="p-4 rounded-lg bg-surface border border-border-subtle space-y-1">
                            <div class="text-sm font-medium text-text-primary">${st.title}</div>
                            <p class="text-xs sm:text-sm text-text-secondary leading-5">${st.desc}</p>
                        </div>
                    `
                        )
                        .join("")}
                </div>
            </div>
        `;
    }
}

function openProjectPopup(project: Project) {
    if (!modalBackdrop || !modalCategory || !modalTitle || !modalContent) return;

    const hadArticleOpen = activeArticleSlug !== null;
    activeArticleSlug = null;
    resetCopyArticleLinkButton();
    setCopyArticleLinkButtonVisible(false);
    if (hadArticleOpen) {
        clearArticleUrlParam("pushState");
    }

    modalCategory.textContent = `${project.type} · ${project.yearDisplay}`;
    modalTitle.textContent = project.cleanTitle;

    let activeTabIndex = 0;

    function updateModalView() {
        if (!modalContent) return;
        const activeView = project.views[activeTabIndex];
        modalContent.innerHTML = `
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                <!-- Colonne gauche : Description, points clés & liens -->
                <div class="lg:col-span-5 space-y-6">
                    <div class="space-y-3">
                        <div class="flex items-center gap-2 flex-wrap">
                            <span class="text-xs font-mono text-accent font-medium">
                                ${project.type}
                            </span>
                            <span class="text-text-muted text-xs">·</span>
                            <span class="text-xs font-mono text-text-muted tabular-nums">
                                ${project.yearDisplay}
                            </span>
                            ${
                                project.status
                                    ? `<span class="px-2 py-0.5 rounded bg-positive-soft border border-positive-border text-xs font-mono text-positive">${project.status}</span>`
                                    : ""
                            }
                        </div>
                        <h2 class="text-2xl font-medium tracking-[-0.02em] text-text-primary">${project.cleanTitle}</h2>
                        <p class="text-xs font-mono text-text-muted">${project.context}</p>
                        <div class="flex flex-wrap gap-1.5 pt-1">
                            ${project.tags
                                .map(
                                    (t) => `
                                <span class="px-2 py-0.5 rounded bg-surface-raised border border-border-subtle font-mono text-xs text-text-secondary">
                                    ${t}
                                </span>
                            `
                                )
                                .join("")}
                        </div>
                    </div>

                    <div class="space-y-2">
                        <h4 class="text-xs font-mono text-text-muted">Présentation</h4>
                        <p class="text-sm text-text-secondary leading-6">
                            ${project.fullDescription}
                        </p>
                    </div>

                    <div class="space-y-2">
                        <h4 class="text-xs font-mono text-text-muted">Points clés</h4>
                        <ul class="space-y-2 text-sm text-text-secondary">
                            ${project.technicalDetails
                                .map(
                                    (item) => `
                                <li class="flex items-start gap-3">
                                    <span class="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0"></span>
                                    <span class="leading-5">${item}</span>
                                </li>
                            `
                                )
                                .join("")}
                        </ul>
                    </div>

                    <div class="pt-4 border-t border-border-divider flex flex-wrap items-center gap-3">
                        ${
                            project.github
                                ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn-primary h-9 px-4 inline-flex items-center gap-2 text-xs">Code source GitHub</a>`
                                : `<span class="h-9 px-3 inline-flex items-center rounded-lg bg-surface-raised border border-border-subtle text-xs font-mono text-text-muted">${
                                      project.visibilityLabel ?? "Code privé"
                                  }</span>`
                        }
                        ${
                            (() => {
                                const linkedArticle = getArticleByProjectId(project.id);
                                return linkedArticle
                                    ? `<button type="button" id="modalOpenArticleBtn" data-article-id="${linkedArticle.id}" class="btn-secondary h-9 px-4 inline-flex items-center gap-1.5 text-xs cursor-pointer"><span>Lire l'article</span>${ARROW_RIGHT_SM_SVG}</button>`
                                    : "";
                            })()
                        }
                        <a href="#stage-contact" id="modalDiscussBtn" class="btn-secondary h-9 px-4 inline-flex items-center text-xs">
                            En discuter
                        </a>
                    </div>
                </div>

                <!-- Colonne droite : Vues techniques -->
                <div class="lg:col-span-7 space-y-4">
                    <div class="inline-flex flex-wrap items-center gap-1 p-1 rounded-lg bg-bg-deep border border-border-subtle">
                        ${project.views
                            .map(
                                (v, idx) => `
                            <button
                                type="button"
                                data-view-idx="${idx}"
                                class="modal-tab-btn px-3 h-7 rounded text-xs font-mono transition-colors cursor-pointer ${
                                    idx === activeTabIndex
                                        ? "bg-surface-raised text-text-primary font-medium"
                                        : "text-text-muted hover:text-text-primary"
                                }"
                            >
                                ${v.tabTitle}
                            </button>
                        `
                            )
                            .join("")}
                    </div>

                    ${renderProjectVisual(activeView)}
                </div>
            </div>
        `;

        modalContent.querySelectorAll<HTMLButtonElement>(".modal-tab-btn").forEach((btn) => {
            btn.addEventListener("click", () => {
                const idxAttr = btn.getAttribute("data-view-idx");
                if (idxAttr !== null) {
                    activeTabIndex = parseInt(idxAttr, 10);
                    updateModalView();
                }
            });
        });

        const openArticleBtn = modalContent.querySelector<HTMLButtonElement>("#modalOpenArticleBtn");
        if (openArticleBtn) {
            openArticleBtn.addEventListener("click", () => {
                const articleId = openArticleBtn.getAttribute("data-article-id");
                const post = blogPosts.find((b) => b.id === articleId);
                if (post) openBlogPopup(post);
            });
        }

        const discussBtn = modalContent.querySelector("#modalDiscussBtn");
        if (discussBtn) {
            discussBtn.addEventListener("click", () => {
                closeModal();
            });
        }
    }

    updateModalView();
    modalBackdrop.classList.add("open");
}

function openBlogPopup(post: BlogPost, options: { updateHistory?: boolean } = {}) {
    if (!modalBackdrop || !modalCategory || !modalTitle || !modalContent) return;

    const { updateHistory = true } = options;
    activeArticleSlug = post.slug;
    resetCopyArticleLinkButton();
    setCopyArticleLinkButtonVisible(true);

    if (updateHistory) {
        setArticleUrlParam(post.slug, "pushState");
    }

    modalCategory.textContent = "Article";
    modalTitle.textContent = post.title;
    modalContent.scrollTop = 0;

    const linkedProject = post.projectId
        ? projects.find((p) => p.id === post.projectId)
        : undefined;

    modalContent.innerHTML = `
        <article class="max-w-2xl mx-auto py-4 space-y-6">
            <header class="space-y-3 border-b border-border-divider pb-6">
                <div class="flex flex-wrap items-center gap-2 text-xs font-mono text-text-muted tabular-nums">
                    <span>${post.date}</span>
                    <span>·</span>
                    <span>${post.readTime}</span>
                    ${
                        post.project
                            ? `<span>·</span>${
                                  linkedProject
                                      ? `<button type="button" id="modalOpenProjectBtn" class="text-accent hover:underline underline-offset-4 cursor-pointer">${post.project}</button>`
                                      : `<span class="text-text-secondary">${post.project}</span>`
                              }`
                            : ""
                    }
                </div>
                <h1 class="text-2xl sm:text-3xl font-medium tracking-[-0.02em] text-text-primary leading-tight">
                    ${post.title}
                </h1>
                <p class="text-sm text-text-secondary leading-6">
                    ${post.summary}
                </p>
                <div class="flex flex-wrap gap-1.5 pt-1">
                    ${post.tags
                        .map(
                            (t) => `
                        <span class="px-2 py-0.5 rounded bg-surface-raised border border-border-subtle font-mono text-xs text-text-secondary">
                            ${t}
                        </span>
                    `
                        )
                        .join("")}
                </div>
            </header>

            <div class="article-prose">
                ${post.content}
            </div>
        </article>
    `;

    const openProjectBtn = modalContent.querySelector<HTMLButtonElement>("#modalOpenProjectBtn");
    if (openProjectBtn && linkedProject) {
        openProjectBtn.addEventListener("click", () => {
            openProjectPopup(linkedProject);
        });
    }

    modalBackdrop.classList.add("open");
}

function closeModal(options: { updateHistory?: boolean } = {}) {
    const { updateHistory = true } = options;
    const hadArticleOpen = activeArticleSlug !== null;
    activeArticleSlug = null;
    resetCopyArticleLinkButton();
    setCopyArticleLinkButtonVisible(false);
    modalBackdrop?.classList.remove("open");

    if (updateHistory && hadArticleOpen) {
        clearArticleUrlParam("pushState");
    }
}

closeModalBtn?.addEventListener("click", () => closeModal());
modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
});
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalBackdrop?.classList.contains("open")) {
        closeModal();
    }
});

copyArticleLinkBtn?.addEventListener("click", async () => {
    if (!activeArticleSlug) return;
    const shareUrl = buildArticleShareUrl(activeArticleSlug);

    try {
        if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(shareUrl);
        } else {
            const tempInput = document.createElement("textarea");
            tempInput.value = shareUrl;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand("copy");
            document.body.removeChild(tempInput);
        }

        if (copyLinkFeedbackTimer !== null) {
            window.clearTimeout(copyLinkFeedbackTimer);
        }
        if (copyArticleLinkLabel) {
            copyArticleLinkLabel.textContent = "Lien copié !";
        }
        copyArticleLinkBtn.classList.remove("text-text-secondary", "border-border-subtle");
        copyArticleLinkBtn.classList.add("text-positive", "border-positive-border");

        copyLinkFeedbackTimer = window.setTimeout(() => {
            resetCopyArticleLinkButton();
        }, 2000);
    } catch (err) {
        console.error("Erreur lors de la copie du lien de l'article:", err);
    }
});

function setupArticleDeepLinking() {
    function syncFromUrl(isInitialLoad: boolean) {
        const params = new URLSearchParams(window.location.search);
        if (params.has("article")) {
            const slug = params.get("article")?.trim() ?? "";
            const post = slug ? getArticleBySlug(slug) : undefined;
            if (post) {
                document.getElementById("blogs")?.scrollIntoView({ behavior: "smooth" });
                openBlogPopup(post, { updateHistory: false });
            } else {
                clearArticleUrlParam("replaceState");
                if (!isInitialLoad && modalBackdrop?.classList.contains("open")) {
                    closeModal({ updateHistory: false });
                }
            }
        } else if (!isInitialLoad && modalBackdrop?.classList.contains("open")) {
            closeModal({ updateHistory: false });
        }
    }

    syncFromUrl(true);
    window.addEventListener("popstate", () => syncFromUrl(false));
}

/* =================================================================
   5. NAVIGATION MOBILE, OBSERVATION DES SECTIONS, COPIE & THÈME
================================================================== */
function setupMobileNav() {
    const btn = document.getElementById("mobileMenuBtn");
    const menu = document.getElementById("mobileNavMenu");
    if (!btn || !menu) return;

    function closeMenu() {
        menu?.classList.add("hidden");
        btn?.setAttribute("aria-expanded", "false");
    }

    btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const willOpen = menu.classList.contains("hidden");
        menu.classList.toggle("hidden", !willOpen);
        btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });

    menu.querySelectorAll(".mobile-nav-link").forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
        if (!menu.contains(e.target as Node) && !btn.contains(e.target as Node)) {
            closeMenu();
        }
    });

    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeMenu();
    });
}

function setupScrollObserver() {
    const scrollContainer = document.getElementById("scrollContainer");
    const sections = document.querySelectorAll(".snap-section");
    const navLinks = document.querySelectorAll(".nav-link");
    const sectionIndicators = document.querySelectorAll(".section-indicator");

    if (!scrollContainer || sections.length === 0) return;

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute("id");
                    navLinks.forEach((link) => {
                        link.classList.toggle("active", link.getAttribute("data-target") === id);
                    });
                    sectionIndicators.forEach((ind) => {
                        ind.classList.toggle("active", ind.getAttribute("data-target") === id);
                    });
                }
            });
        },
        {
            root: scrollContainer,
            threshold: 0.55,
        }
    );

    sections.forEach((sec) => observer.observe(sec));

    sectionIndicators.forEach((ind) => {
        ind.addEventListener("click", (e) => {
            e.preventDefault();
            const targetId = ind.getAttribute("data-target");
            if (!targetId) return;
            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: "smooth" });
                history.replaceState(null, "", `#${targetId}`);
            }
        });
    });
}

function setupCopyEmail() {
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    if (!copyEmailBtn) return;

    copyEmailBtn.addEventListener("click", async () => {
        const email = profile.email;
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(email);
            } else {
                const tempInput = document.createElement("textarea");
                tempInput.value = email;
                document.body.appendChild(tempInput);
                tempInput.select();
                document.execCommand("copy");
                document.body.removeChild(tempInput);
            }

            const originalText = copyEmailBtn.textContent;
            copyEmailBtn.textContent = "Copié";
            setTimeout(() => {
                copyEmailBtn.textContent = originalText;
            }, 2000);
        } catch (err) {
            console.error("Erreur lors de la copie de l'email:", err);
        }
    });
}

function setupThemeToggle() {
    const btn = document.getElementById("themeToggleBtn");
    if (!btn) return;

    btn.addEventListener("click", () => {
        const isLight = document.documentElement.classList.toggle("light");
        try {
            localStorage.setItem("theme", isLight ? "light" : "dark");
        } catch (e) {
            console.error("Impossible d'enregistrer le thème dans localStorage", e);
        }
    });
}

/* =================================================================
   INITIALISATION
================================================================== */
setupThemeToggle();
setupMobileNav();
initSimulatorInstrument();
setupProjectFilters();
setupBlogPosts();
setupScrollObserver();
setupCopyEmail();
setupArticleDeepLinking();
