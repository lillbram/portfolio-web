/* ═══════════════════════════════════════════════════════════════════
   V2 REDESIGN — "Forest UI"
   Branch-only preview implementing the new IA/visual system from the
   Figma file (lzoR967dLbS80tOMvon4Ma). Reuses PROJECTS/EXPERIENCE from
   data.jsx for all real content. Sections marked "// DRAFT COPY" below
   pull placeholder text straight from the Figma file's generic
   template content (skills grid, tools list) — flagged for review,
   not authored claims about Bob's actual work.
   ═══════════════════════════════════════════════════════════════════ */

/* ── helpers ── */
function categoryFor(project) {
  if (project.chips.includes("Mobile App")) return "Mobile App";
  if (project.chips.includes("SaaS")) return "SaaS";
  return project.chips[0] || "Work";
}
function getSection(project, type) {
  return (project.sections || []).find((s) => s.type === type) || null;
}
function shortTitle(project) {
  return project.title.split(" — ")[0];
}
function leadTag(project) {
  return project.badge || null;
}
// Set to a real headshot path (e.g. "bob-headshot.webp") to show it on Home and About.
const HEADSHOT = null;

/* ── shared: Header ── */
function HeaderNavV2({ route, onNav }) {
  const links = [
    { id: "home", label: "Home", href: "/" },
    { id: "work", label: "Works", href: "/work/" },
    { id: "about", label: "Skills", href: "/about/#skills" },
    { id: "about", label: "Experience", href: "/about/" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ];
  // Over the home hero the bar is transparent with white text; once the hero
  // has scrolled up behind it, it goes back to the solid white bar.
  const barRef = React.useRef(null);
  const [menuOpen, setMenuOpen] = React.useState(false);
  React.useEffect(() => {
    setMenuOpen(false);
  }, [route]);
  const [overHero, setOverHero] = React.useState(route === "home");
  React.useEffect(() => {
    if (route !== "home") {
      setOverHero(false);
      return;
    }
    const check = () => {
      const hero = document.querySelector(".v2-hero");
      const barH = barRef.current ? barRef.current.offsetHeight : 0;
      setOverHero(!!hero && hero.getBoundingClientRect().bottom > barH);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [route]);
  return (
    <div
      ref={barRef}
      className={
        "v2-header" +
        (route === "home" ? " v2-header--fixed" : "") +
        (overHero && !menuOpen ? " v2-header--over-hero" : "")
      }
    >
      <a href="/" className="v2-logo" onClick={(e) => onNav(e, "/")}>
        Bob Ellson
      </a>
      <div className={"v2-nav-links" + (menuOpen ? " open" : "")}>
        {links.map((l, i) => (
          <a
            key={i}
            href={l.href}
            className={route === l.id ? "active" : ""}
            onClick={(e) => {
              setMenuOpen(false);
              onNav(e, l.href);
            }}
          >
            {l.label}
          </a>
        ))}
      </div>
      <div className="v2-header-actions">
        <span className="v2-status-pill">
          <span className="v2-status-dot" />
          Open to work
        </span>
        <a
          href="resume.pdf"
          download
          className="v2-header-resume"
          aria-label="Download resume"
        >
          <span className="v2-header-resume-long">Download resume</span>
          <span className="v2-header-resume-short">Resume</span> ↓
        </a>
      </div>
      <button
        type="button"
        className="v2-menu-btn"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {menuOpen ? (
            <>
              <path d="M6 6 L18 18" />
              <path d="M18 6 L6 18" />
            </>
          ) : (
            <>
              <path d="M4 7 H20" />
              <path d="M4 12 H20" />
              <path d="M4 17 H20" />
            </>
          )}
        </svg>
      </button>
    </div>
  );
}

/* ── shared: Footer ── */
function FooterV2() {
  return (
    <div className="v2-footer" id="contact">
      <div className="v2-footer-main">
        <div
          style={{
            maxWidth: 480,
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          <p
            style={{
              fontSize: 47,
              fontWeight: 800,
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Let's build products that users love and businesses need.
          </p>
          <p
            style={{
              fontSize: 16,
              lineHeight: 1.6,
              color: "var(--v2-mist)",
              margin: 0,
            }}
          >
            Open to Product Manager, Product Designer and Product Owner roles,
            and freelance projects. Based in Jakarta, Indonesia (UTC+7). Open to
            remote, worldwide.
          </p>
        </div>
        <div
          className="v2-footer-contact"
          style={{ display: "flex", flexDirection: "column", gap: 24 }}
        >
          <p
            style={{
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: ".04em",
              textTransform: "uppercase",
              color: "var(--v2-mist)",
              margin: 0,
            }}
          >
            Contact &amp; Socials
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <a
              href="mailto:abrahambobellson@gmail.com"
              className="v2-footer-email"
              style={{ fontWeight: 500 }}
            >
              abrahambobellson@gmail.com
            </a>
            <div style={{ display: "flex", gap: 8 }}>
              {[
                {
                  label: "in",
                  name: "LinkedIn",
                  href: "https://www.linkedin.com/in/ellson-l-muda/",
                },
                {
                  label: "Be",
                  name: "Behance",
                  href: "https://www.behance.net/abrahamellson",
                },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 4,
                    background: "white",
                    color: "var(--v2-deep-forest)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 16,
                    fontWeight: 800,
                  }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="v2-footer-line" />
      <div className="v2-footer-bottom">
        <span>© 2026 Bob Ellson. All rights reserved.</span>
        <span>Designed by Bob Ellson</span>
      </div>
    </div>
  );
}

/* ── shared: Work card ── */
function WorkCardV2({ project, onOpen }) {
  return (
    <div className="v2-work-card-wrap">
      <a
        href={"/project/" + project.id + "/"}
        className="v2-work-card"
        onClick={(e) => {
          e.preventDefault();
          onOpen(project);
        }}
      >
        {project.coverImg ? (
          <img
            className="v2-work-img"
            src={project.coverImg}
            alt={project.title}
          />
        ) : (
          <div className="v2-work-img v2-cover-empty">
            <span>Cover image placeholder</span>
          </div>
        )}
        <span className="v2-cat-pill">{categoryFor(project)}</span>
        <div className="v2-work-row">
          <h3 className="v2-work-title">{shortTitle(project)}</h3>
          {leadTag(project) && (
            <span className="v2-work-tag">{leadTag(project)}</span>
          )}
        </div>
        <p className="v2-work-desc">{project.subtitle}</p>
      </a>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="v2-demo-link"
        >
          Try it live ↗
        </a>
      )}
    </div>
  );
}

/* ── Page: Home ── */
// Proof strip under the headline. Every figure comes from resume.pdf.
const PROOF = [
  { v: "10+", l: "stores live" },
  { v: "300k+", l: "CRM profiles" },
  { v: "98", l: "channels unified" },
  { v: "IDR 300M", l: "first-month revenue" },
];
const HOW_I_WORK = [
  {
    n: "01",
    t: "Research",
    d: "Talk to users and map the system before screens.",
  },
  {
    n: "02",
    t: "Prototype in code",
    d: "Working prototypes built with Claude Code, tested on real devices.",
  },
  {
    n: "03",
    t: "Ship with engineers",
    d: "Front-end knowledge makes handoff clean.",
  },
];
// Add { quote, name, role } objects here. The section stays hidden while this is empty.
const TESTIMONIALS = [];

function HomeV2({ projects, onOpen, onNav }) {
  const deepIds = ["pos", "career-solution"];
  const deep = deepIds
    .map((id) => projects.find((p) => p.id === id))
    .filter(Boolean);
  const more = projects.filter((p) => !deepIds.includes(p.id));
  return (
    <>
      <div className="v2-hero">
        <div className="v2-hero-copy">
          <div className="v2-hero-kicker">Hi, I'm Bob Ellson</div>
          <h1 className="v2-hero-title">Product Designer for B2B Systems.</h1>
          <p className="v2-hero-sub">
            I built design systems from zero to launch, and prototyping it in
            real code.
          </p>
          <ul className="v2-proof">
            {PROOF.map((p) => (
              <li key={p.l}>
                <span className="v2-proof-v">{p.v}</span>{" "}
                <span className="v2-proof-l">{p.l}</span>
              </li>
            ))}
          </ul>
          <div className="v2-hero-ctas">
            <a
              href="/work/"
              className="v2-btn-primary"
              onClick={(e) => onNav(e, "/work/")}
            >
              View Work
            </a>
            <a
              href="/#contact"
              className="v2-btn-secondary"
              onClick={(e) => onNav(e, "/#contact")}
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      <div className="v2-container v2-section">
        <div className="v2-section-head">
          <h2 className="v2-h2">Selected Work</h2>
          <a
            href="/work/"
            className="v2-link"
            onClick={(e) => onNav(e, "/work/")}
          >
            View all {projects.length} projects →
          </a>
        </div>
        <div className="v2-work-grid v2-work-grid--2">
          {deep.map((p) => (
            <WorkCardV2 key={p.id} project={p} onOpen={onOpen} />
          ))}
        </div>
      </div>

      <div className="v2-container v2-section" style={{ paddingTop: 0 }}>
        <div className="v2-section-head">
          <h2 className="v2-h2">More work</h2>
        </div>
        <div className="v2-work-grid">
          {more.map((p) => (
            <WorkCardV2 key={p.id} project={p} onOpen={onOpen} />
          ))}
        </div>
      </div>

      <div className="v2-how-band">
        <div className="v2-container v2-section">
          <h2 className="v2-h2" style={{ marginBottom: 28 }}>
            How I work
          </h2>
          <div className="v2-how-grid">
            {HOW_I_WORK.map((h) => (
              <div key={h.n} className="v2-how-step">
                <div className="v2-how-n">{h.n}</div>
                <div className="v2-how-t">{h.t}</div>
                <p className="v2-how-d">{h.d}</p>
              </div>
            ))}
          </div>
          <p className="v2-body" style={{ margin: "28px 0 0", maxWidth: 760 }}>
            I use AI as a thinking partner for edge cases, UX copy and design
            system iteration. Core design decisions stay mine.
          </p>
        </div>
      </div>

      {TESTIMONIALS.length > 0 && (
        <div className="v2-container v2-section">
          <h2 className="v2-h2" style={{ marginBottom: 24 }}>
            What people say
          </h2>
          <div className="v2-quote-grid">
            {TESTIMONIALS.map((t, i) => (
              <figure key={i} className="v2-quote">
                <blockquote>{t.quote}</blockquote>
                <figcaption>
                  {t.name}, {t.role}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      )}

      <div
        className={
          "v2-container v2-about-preview" +
          (HEADSHOT ? "" : " v2-about-preview--solo")
        }
      >
        {HEADSHOT && (
          <img className="v2-about-photo" src={HEADSHOT} alt="Bob Ellson" />
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div className="v2-eyebrow">Hello, I'm Bob</div>
          <h2
            style={{
              fontSize: 47,
              fontWeight: 800,
              color: "var(--v2-deep-forest)",
              margin: 0,
              lineHeight: 1.25,
            }}
          >
            Product Designer in Jakarta.
          </h2>
          <p className="v2-body" style={{ margin: 0 }}>
            6+ years taking B2B and mobile products from 0 to 1, including
            product management at Kalbe and Lakuemas.
          </p>
          <a
            href="/about/"
            className="v2-btn-primary"
            style={{ alignSelf: "flex-start" }}
            onClick={(e) => onNav(e, "/about/")}
          >
            More about me &amp; resume →
          </a>
        </div>
      </div>

      <div className="v2-contact-band">
        <div className="v2-container v2-contact v2-contact--solo">
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <h2
              style={{
                fontSize: "clamp(36px, 8vw, 62px)",
                fontWeight: 800,
                color: "var(--v2-deep-forest)",
                margin: 0,
              }}
            >
              Have a project in mind?
            </h2>
            <p
              style={{
                fontSize: 18,
                lineHeight: 1.6,
                color: "var(--v2-slate)",
                margin: 0,
              }}
            >
              I'm open to Product Manager, Product Designer and Product Owner
              roles, and freelance projects.
            </p>
            <a
              href="mailto:abrahambobellson@gmail.com"
              className="v2-btn-primary"
              style={{ alignSelf: "flex-start" }}
            >
              Email me
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

/* ── Page: Works Index ── */
function WorkIndexV2({ projects, onOpen }) {
  const cats = ["All", ...Array.from(new Set(projects.map(categoryFor)))];
  const [filter, setFilter] = React.useState("All");
  const filtered =
    filter === "All"
      ? projects
      : projects.filter((p) => categoryFor(p) === filter);
  // Order within each group follows PROJECTS in data.jsx.
  const main = filtered.filter((p) => !p.earlier);
  const earlier = filtered.filter((p) => p.earlier);
  const cards = (list) =>
    list.map((p) => <WorkCardV2 key={p.id} project={p} onOpen={onOpen} />);
  return (
    <div className="v2-container" style={{ paddingBottom: 96 }}>
      <div style={{ padding: "96px 0 0" }}>
        <h1 className="v2-h2" style={{ fontSize: 62 }}>
          Selected Work
        </h1>
        <p className="v2-body" style={{ maxWidth: 800, marginTop: 16 }}>
          Case studies on B2B systems, design systems and mobile products, with
          live demos you can try.
        </p>
      </div>
      <div className="v2-filter-row">
        {cats.map((c) => (
          <button
            key={c}
            className={"v2-chip" + (filter === c ? " active" : "")}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>
      {main.length > 0 && (
        <div className="v2-work-grid v2-work-grid--2">{cards(main)}</div>
      )}
      {earlier.length > 0 && (
        <>
          <h2
            className={
              "v2-work-group" + (main.length > 0 ? " v2-work-group--after" : "")
            }
          >
            Earlier consumer work
          </h2>
          <div className="v2-work-grid">{cards(earlier)}</div>
        </>
      )}
    </div>
  );
}

/* ── Dummy image placeholder — swap for real screenshots/photos later ── */
function DummyImage({ label }) {
  return (
    <div
      className="v2-cs-gallery"
      style={{ gridTemplateColumns: "minmax(0,1fr)" }}
    >
      <div className="v2-dummy-img">
        <span>{label || "Image placeholder — add real image later"}</span>
      </div>
    </div>
  );
}

// Unfinished sections (`draft: true` in data.jsx) show on localhost only, so
// placeholders can never reach the live site.
const SHOW_DRAFTS = ["localhost", "127.0.0.1"].includes(
  window.location.hostname,
);

/* Visible marker for details that still have to be written. */
function TodoBox({ items }) {
  return (
    <div className="v2-todo">
      <div className="v2-todo-t">Placeholder, to be added</div>
      <ul>
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

/* Left-to-right (top-to-bottom on phones) boxes joined by arrows. */
function FlowDiagram({ columns }) {
  return (
    <div className="v2-flow">
      {columns.map((col, c) => (
        <React.Fragment key={c}>
          {c > 0 && (
            <div className="v2-flow-arrow" aria-hidden="true">
              →
            </div>
          )}
          <div className="v2-flow-col">
            {col.map((node) => (
              <div key={node.t} className="v2-flow-node">
                <div className="v2-flow-t">{node.t}</div>
                <div className="v2-flow-d">{node.d}</div>
              </div>
            ))}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
}

/* ── Context & Challenge breakdown blocks ── */
function ContextBlock({ block, project }) {
  if (block.draft && !SHOW_DRAFTS) return null;
  if (block.type === "matrix") {
    return (
      <div className="v2-ctx-block">
        <h3 className="v2-ctx-title">{block.title}</h3>
        <div className="v2-matrix">
          <table>
            <thead>
              <tr>
                <th scope="col">Task</th>
                {block.roles.map((r) => (
                  <th key={r} scope="col">
                    {r}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.task}>
                  <th scope="row">{row.task}</th>
                  {row.access.map((a, i) => (
                    <td key={i}>{a}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {block.todo && <TodoBox items={block.todo} />}
      </div>
    );
  }
  if (block.type === "problem-list") {
    return (
      <div className="v2-ctx-block">
        <h3 className="v2-ctx-title">{block.title}</h3>
        {block.intro && <p className="v2-ctx-intro">{block.intro}</p>}
        <ul className="v2-ctx-problem-list">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }
  if (block.type === "personas") {
    return (
      <div className="v2-ctx-block">
        <h3 className="v2-ctx-title">{block.title}</h3>
        {block.intro && <p className="v2-ctx-intro">{block.intro}</p>}
        <div className="v2-persona-grid">
          {block.items.map((p, i) => (
            <div key={i} className="v2-persona">
              <div className="v2-persona-head">
                <span className="v2-persona-avatar">{p.name.charAt(0)}</span>
                <div>
                  <div className="v2-persona-name">{p.name}</div>
                  <div className="v2-persona-meta">{p.meta}</div>
                </div>
              </div>
              <p className="v2-persona-bio">{p.bio}</p>
              <div className="v2-persona-label">Problem</div>
              <p className="v2-persona-text">{p.problem}</p>
              <div className="v2-persona-label">Solution</div>
              <p className="v2-persona-text">{p.solution}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (block.type === "list") {
    return (
      <div className="v2-ctx-block">
        <h3 className="v2-ctx-title">{block.title}</h3>
        {block.intro && <p className="v2-ctx-intro">{block.intro}</p>}
        <ul className="v2-ctx-menu-list">
          {block.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }
  if (block.type === "feature") {
    const galleryClass =
      "v2-cs-gallery" + (block.bareImgs ? " v2-cs-gallery--bare" : "");
    return (
      <div className="v2-ctx-block">
        <h3 className="v2-ctx-title">{block.title}</h3>
        <p className="v2-ctx-body">{block.body}</p>
        {block.imgs ? (
          <div
            className={galleryClass}
            style={{
              gridTemplateColumns: block.imgs
                .map(() => "minmax(0,1fr)")
                .join(" "),
              ...(block.galleryMaxWidth
                ? {
                    maxWidth: block.galleryMaxWidth,
                    marginLeft: "auto",
                    marginRight: "auto",
                  }
                : {}),
            }}
          >
            {block.imgs.map((src, i) => (
              <img key={i} src={src} alt={block.title} />
            ))}
          </div>
        ) : block.img ? (
          <div
            className={galleryClass}
            style={{ gridTemplateColumns: "minmax(0,1fr)" }}
          >
            <img src={block.img} alt={block.title} />
          </div>
        ) : (
          block.image && (
            <DummyImage label={block.title + " — image placeholder"} />
          )
        )}
      </div>
    );
  }
  if (block.type === "flow") {
    return (
      <div className="v2-ctx-block">
        <h3 className="v2-ctx-title">{block.title}</h3>
        {block.body && <p className="v2-ctx-body">{block.body}</p>}
        <FlowDiagram columns={block.flow} />
        {block.todo && <TodoBox items={block.todo} />}
      </div>
    );
  }
  if (block.type === "part") {
    return (
      <div className="v2-ctx-block v2-part">
        <h2 className="v2-part-t">{block.title}</h2>
        <p className="v2-ctx-body">{block.body}</p>
      </div>
    );
  }
  // narrative
  const galleryClass =
    "v2-cs-gallery" + (block.bareImgs ? " v2-cs-gallery--bare" : "");
  return (
    <div className="v2-ctx-block">
      <h3 className="v2-ctx-title">{block.title}</h3>
      {block.body && <p className="v2-ctx-body">{block.body}</p>}
      {block.todo && <TodoBox items={block.todo} />}
      {block.demoNote && (block.demo || project.demo) && (
        <>
          <p className="v2-ctx-body" style={{ marginTop: 16 }}>
            {block.demoNote}
          </p>
          <a
            href={block.demo || project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="v2-btn-primary"
            style={{
              marginTop: 8,
              marginBottom: 24,
              display: "inline-block",
              ...(block.demoBtnColor || project.demoBtnColor
                ? { background: block.demoBtnColor || project.demoBtnColor }
                : {}),
              ...(!block.demoBtnColor && project.demoBtnTextColor
                ? { color: project.demoBtnTextColor }
                : {}),
            }}
          >
            Try the Interactive Prototype ↗
          </a>
        </>
      )}
      {block.video ? (
        <div
          className={galleryClass}
          style={{ gridTemplateColumns: "minmax(0,1fr)" }}
        >
          <video
            src={block.video}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          />
        </div>
      ) : block.imgRows && block.fitPanel ? (
        <div className="v2-cs-panel">
          {block.imgRows.map((row, r) => (
            <div key={r} className="v2-cs-panel-row">
              {row.map((src, i) => (
                <img key={i} src={src} alt={block.title} />
              ))}
            </div>
          ))}
        </div>
      ) : block.imgRows ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {block.imgRows.map((row, r) => (
            <div
              key={r}
              className={galleryClass}
              style={{
                gridTemplateColumns: row.map(() => "minmax(0,1fr)").join(" "),
              }}
            >
              {row.map((src, i) => (
                <img key={i} src={src} alt={block.title} />
              ))}
            </div>
          ))}
        </div>
      ) : block.imgs ? (
        <div
          className={galleryClass}
          style={{
            gridTemplateColumns: block.imgs
              .map(() => "minmax(0,1fr)")
              .join(" "),
          }}
        >
          {block.imgs.map((src, i) => (
            <img key={i} src={src} alt={block.title} />
          ))}
        </div>
      ) : block.img ? (
        <div
          className={galleryClass}
          style={{ gridTemplateColumns: "minmax(0,1fr)" }}
        >
          <img src={block.img} alt={block.title} />
        </div>
      ) : (
        block.image && (
          <DummyImage label={block.title + " — image placeholder"} />
        )
      )}
    </div>
  );
}

/* ── POS story blocks ── */
function StoryDecisions({ items }) {
  return (
    <div className="v2-decisions">
      {items.map((d, i) => (
        <div key={i} className="v2-decision">
          <div className="v2-decision-n">Decision {i + 1}</div>
          <h3 className="v2-decision-t">{d.title}</h3>
          <dl>
            <dt>Chose</dt>
            <dd>{d.chose}</dd>
            <dt>Rejected</dt>
            <dd>{d.rejected}</dd>
            <dt>Why</dt>
            <dd>{d.why}</dd>
            {d.result && (
              <>
                <dt>What happened</dt>
                <dd>{d.result}</dd>
              </>
            )}
          </dl>
        </div>
      ))}
    </div>
  );
}

/* Measured results. Estimates are rendered separately and labelled one by one. */
function ResultsGrid({ items }) {
  return (
    <div className="v2-results">
      {items.map((r, i) => (
        <div key={i} className="v2-result">
          <div className="v2-result-v">{r.v}</div>
          <div className="v2-result-l">{r.l}</div>
        </div>
      ))}
    </div>
  );
}

function DesignSystemV2({ ds }) {
  const light = ["#F8F6F1"];
  return (
    <div className="v2-ds">
      <p className="v2-ctx-body" style={{ marginBottom: 28, maxWidth: 820 }}>
        {ds.intro}
      </p>

      <div className="v2-ds-label">Color</div>
      <div className="v2-ds-colors">
        {ds.colors.map((c) => (
          <div key={c.hex}>
            <div
              className="v2-ds-swatch"
              style={{
                background: c.hex,
                border: light.includes(c.hex)
                  ? "1px solid var(--v2-border)"
                  : "none",
              }}
            />
            <div className="v2-ds-name">{c.name}</div>
            <div className="v2-ds-mono">{c.hex}</div>
            <div className="v2-ds-use">{c.use}</div>
          </div>
        ))}
      </div>

      <div className="v2-ds-label">Type scale (Inter)</div>
      <div className="v2-ds-type">
        {ds.type.map((t) => (
          <div key={t.label} className="v2-ds-type-row">
            <div className="v2-ds-mono">
              {t.size}px / {t.weight}
            </div>
            <div
              style={{
                fontSize: Math.min(t.size, 24),
                fontWeight: t.weight,
                textTransform: t.size === 11 ? "uppercase" : "none",
                letterSpacing: t.size === 11 ? ".06em" : "normal",
              }}
            >
              {t.label}
            </div>
            <div className="v2-ds-use">{t.use}</div>
          </div>
        ))}
      </div>

      <div className="v2-ds-label">Spacing</div>
      <div className="v2-ds-spacing">
        {ds.spacing.map((n) => (
          <div key={n} style={{ textAlign: "center" }}>
            <div
              style={{
                width: Math.min(n * 1.4, 64),
                height: Math.min(n * 1.4, 64),
                background: "#3D55CC",
                borderRadius: 4,
                opacity: 0.2 + n / 60,
              }}
            />
            <div className="v2-ds-mono" style={{ marginTop: 6 }}>
              {n}px
            </div>
          </div>
        ))}
      </div>

      <div className="v2-ds-label">Components and states</div>
      <div className="v2-ds-comps">
        <div className="v2-ds-card">
          <div className="v2-ds-card-t">Button</div>
          <div className="v2-ds-row">
            <button type="button" className="ds-btn ds-btn--primary">
              Primary
            </button>
            <button type="button" className="ds-btn ds-btn--secondary">
              Secondary
            </button>
            <button type="button" className="ds-btn ds-btn--ghost">
              Ghost
            </button>
            <button type="button" className="ds-btn ds-btn--danger">
              Danger
            </button>
            <button type="button" className="ds-btn ds-btn--disabled" disabled>
              Disabled
            </button>
          </div>
        </div>
        <div className="v2-ds-card">
          <div className="v2-ds-card-t">Input</div>
          <div className="v2-ds-inputs">
            {[
              ["Default", "ds-in", "Type a name"],
              ["Focus", "ds-in ds-in--focus", "Budi S"],
              ["Error", "ds-in ds-in--error", "!!"],
              ["Disabled", "ds-in ds-in--disabled", "Locked"],
            ].map(([n, c, v]) => (
              <div key={n}>
                <div className={c}>{v}</div>
                <div className="v2-ds-use" style={{ marginTop: 6 }}>
                  {n}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="v2-ds-card">
          <div className="v2-ds-card-t">Status badge</div>
          <div className="v2-ds-row">
            <span className="ds-badge ds-badge--ok">In Stock</span>
            <span className="ds-badge ds-badge--warn">Low Stock</span>
            <span className="ds-badge ds-badge--bad">Out of Stock</span>
          </div>
        </div>
        <div className="v2-ds-card">
          <div className="v2-ds-card-t">Card (KPI)</div>
          <div className="ds-kpi">
            <div className="ds-kpi-top">
              <span>Today's revenue</span>
              <span className="ds-badge ds-badge--ok">+12.4%</span>
            </div>
            <div className="ds-kpi-v">Rp 12.4M</div>
          </div>
        </div>
        <div className="v2-ds-card">
          <div className="v2-ds-card-t">Table row</div>
          <div className="ds-tr">
            <span>Es Kopi Susu</span>
            <span>SKU-0142</span>
            <span className="ds-badge ds-badge--ok">In Stock</span>
          </div>
          <div className="ds-tr">
            <span>Teh Botol</span>
            <span>SKU-0218</span>
            <span className="ds-badge ds-badge--warn">Low Stock</span>
          </div>
        </div>
        <div className="v2-ds-card">
          <div className="v2-ds-card-t">Modal</div>
          <div className="ds-modal">
            <div className="ds-modal-t">Delete promo?</div>
            <div className="v2-ds-use">This cannot be undone.</div>
            <div
              className="v2-ds-row"
              style={{ marginTop: 12, justifyContent: "flex-end" }}
            >
              <button type="button" className="ds-btn ds-btn--ghost">
                Cancel
              </button>
              <button type="button" className="ds-btn ds-btn--danger">
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
      {ds.note && (
        <p className="v2-ds-use" style={{ marginTop: 20 }}>
          {ds.note}
        </p>
      )}
    </div>
  );
}

/* ── Reading progress bar ── */
function ReadingProgress() {
  const [p, setP] = React.useState(0);
  React.useEffect(() => {
    const f = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? Math.min(1, window.scrollY / h) : 0);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    window.addEventListener("resize", f);
    return () => {
      window.removeEventListener("scroll", f);
      window.removeEventListener("resize", f);
    };
  }, []);
  return (
    <div className="v2-progress" aria-hidden="true">
      <div style={{ transform: "scaleX(" + p + ")" }} />
    </div>
  );
}

/* ── Page: Case Study ── */
function CaseStudyV2({ project, projects, onOpen }) {
  const stats = getSection(project, "stats");
  const text = getSection(project, "text");
  const problems = getSection(project, "problems");
  const impact = getSection(project, "impact");
  const idx = projects.findIndex((p) => p.id === project.id);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  // Estimates only show once they carry a one-line `note` in data.jsx saying
  // how they were estimated. No note, no number on the page.
  const lead = (stats && stats.items.find((it) => it.note)) || null;
  const estimates = impact ? impact.items.filter((it) => it.note) : [];
  const results = project.results || [];
  // A case covering several apps lists them in `demos`; others have one `demo`.
  const demos = project.demos || (project.demo ? [{ url: project.demo }] : []);
  const demoStyle = {
    ...(project.demoBtnColor ? { background: project.demoBtnColor } : {}),
    ...(project.demoBtnTextColor ? { color: project.demoBtnTextColor } : {}),
  };
  const story = project.story || null;
  // The "My role" box already names the team, so the meta line leaves it out.
  const teamLine = [!project.myRole && project.team, project.duration]
    .filter(Boolean)
    .join(" · ");
  const pmBlocks = ((story && story.pm) || []).filter(
    (b) => SHOW_DRAFTS || !b.draft,
  );

  return (
    <div className="v2-container" style={{ paddingBottom: 48 }}>
      <ReadingProgress />
      {/* Hero */}
      <div style={{ padding: "96px 0 32px" }}>
        <h1
          style={{
            fontSize: "clamp(36px, 8vw, 62px)",
            fontWeight: 800,
            color: "var(--v2-deep-forest)",
            margin: "0 0 16px",
          }}
        >
          {shortTitle(project)}
        </h1>
        {project.platforms && (
          <div className="v2-cs-platforms">
            {project.platforms.map((p, i) => (
              <span key={i} className="v2-cat-pill">
                {p}
              </span>
            ))}
          </div>
        )}
        <div className="v2-cs-hero-meta">
          <span>{project.role}</span>
          {teamLine && <span>·</span>}
          {teamLine && <span>{teamLine}</span>}
        </div>
        {project.myRole && (
          <div className="v2-myrole">
            <div className="v2-eyebrow v2-myrole-t">My role</div>
            <p>{project.myRole}</p>
          </div>
        )}
        {project.coverImg ? (
          <img
            className="v2-cs-cover"
            style={{ marginTop: 32, aspectRatio: "16/8" }}
            src={project.coverImg}
            alt={project.title}
          />
        ) : (
          <div
            className="v2-cs-cover v2-cover-empty"
            style={{ marginTop: 32, aspectRatio: "16/8" }}
          >
            <span>Cover image placeholder</span>
          </div>
        )}
        {demos.length > 0 && (
          <div className="v2-cs-demos">
            {demos.map((d) => (
              <a
                key={d.url}
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-btn-primary v2-cs-demo-top"
                style={demoStyle}
              >
                {d.label || "Try it live ↗"}
              </a>
            ))}
          </div>
        )}
        {project.badge ? (
          <div className="v2-cs-banner">
            <div className="v2-eyebrow" style={{ marginBottom: 6 }}>
              Result
            </div>
            <div
              style={{
                fontSize: 42,
                fontWeight: 800,
                color: "var(--v2-deep-forest)",
              }}
            >
              {project.badge}
            </div>
          </div>
        ) : (
          lead && (
            <div className="v2-cs-banner">
              <div className="v2-eyebrow" style={{ marginBottom: 6 }}>
                Estimated impact
              </div>
              <div
                style={{
                  fontSize: 42,
                  fontWeight: 800,
                  color: "var(--v2-deep-forest)",
                }}
              >
                {lead.value} {lead.label}
              </div>
              <div
                style={{ fontSize: 20, color: "var(--v2-slate)", marginTop: 6 }}
              >
                {lead.sub}
              </div>
              <div className="v2-cs-stat-solves">
                How estimated: {lead.note}
              </div>
            </div>
          )
        )}
      </div>

      {/* Context & Challenge */}
      <div
        style={{ padding: "64px 0", borderTop: "1px solid var(--v2-border)" }}
      >
        <h2
          style={{
            fontSize: 36,
            fontWeight: 800,
            color: "var(--v2-deep-forest)",
            margin: "0 0 32px",
          }}
        >
          The Context &amp; Challenge
        </h2>

        {story ? (
          <div style={{ maxWidth: 860 }}>
            {story.context.map((t, i) => (
              <p
                key={i}
                style={{
                  fontSize: i === 0 ? 21 : 18,
                  color: i === 0 ? "var(--v2-ink)" : "var(--v2-slate)",
                  lineHeight: 1.6,
                  margin: "0 0 16px",
                }}
              >
                {t}
              </p>
            ))}
          </div>
        ) : (
          <div
            className="v2-cs-two-col"
            style={{ padding: 0, borderTop: "none" }}
          >
            <div>
              <p
                style={{
                  fontSize: 18,
                  color: "var(--v2-slate)",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {project.summary}
              </p>
            </div>
            <div>
              {text && (
                <p
                  style={{
                    fontSize: 19,
                    lineHeight: 1.6,
                    color: "var(--v2-ink)",
                    margin: 0,
                  }}
                >
                  {text.content}
                </p>
              )}
              {problems && problems.items[0] && (
                <div className="v2-cs-callout">
                  <div
                    style={{
                      fontSize: 17,
                      fontWeight: 700,
                      color: "var(--v2-deep-forest)",
                      marginBottom: 6,
                    }}
                  >
                    Why this problem matters:
                  </div>
                  <div
                    style={{
                      fontSize: 17,
                      color: "var(--v2-slate)",
                      lineHeight: 1.55,
                    }}
                  >
                    {problems.items[0].impact}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {story && (
          <>
            {story.constraints && (
              <div className="v2-ctx-block" style={{ marginTop: 40 }}>
                <h3 className="v2-ctx-title">Constraints</h3>
                <ul className="v2-ctx-menu-list">
                  {story.constraints.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            )}
            {pmBlocks.length > 0 && (
              <div className="v2-ctx-breakdown" style={{ marginTop: 40 }}>
                {pmBlocks.map((block, i) => (
                  <ContextBlock key={i} block={block} project={project} />
                ))}
              </div>
            )}
            {story.decisions && (
              <div className="v2-ctx-block" style={{ marginTop: 40 }}>
                <h3 className="v2-ctx-title">Key decisions</h3>
                <StoryDecisions items={story.decisions} />
              </div>
            )}
          </>
        )}

        {project.contextBreakdown && (
          <div className="v2-ctx-breakdown" style={{ marginTop: 48 }}>
            {project.contextBreakdown.map((block, i) => (
              <ContextBlock key={i} block={block} project={project} />
            ))}
          </div>
        )}
      </div>

      {story && (
        <>
          {story.designSystem && (
            <div
              style={{
                padding: "64px 0",
                borderTop: "1px solid var(--v2-border)",
              }}
            >
              <h2
                style={{
                  fontSize: 36,
                  fontWeight: 800,
                  color: "var(--v2-deep-forest)",
                  margin: "0 0 24px",
                }}
              >
                Design system
              </h2>
              <DesignSystemV2 ds={story.designSystem} />
            </div>
          )}
          <div
            style={{
              padding: "64px 0",
              borderTop: "1px solid var(--v2-border)",
            }}
          >
            <h2
              style={{
                fontSize: 36,
                fontWeight: 800,
                color: "var(--v2-deep-forest)",
                margin: 0,
              }}
            >
              Results
            </h2>
            <ResultsGrid items={story.results} />
          </div>
        </>
      )}

      {/* Outcomes & Business Impact */}
      {!story && (results.length > 0 || estimates.length > 0) && (
        <div
          style={{ padding: "64px 0", borderTop: "1px solid var(--v2-border)" }}
        >
          <h2
            style={{
              fontSize: 36,
              fontWeight: 800,
              color: "var(--v2-deep-forest)",
              margin: 0,
            }}
          >
            Outcomes
          </h2>
          {results.length > 0 && <ResultsGrid items={results} />}
          {estimates.length > 0 && (
            <div
              className={
                "v2-cs-stat-row" +
                (estimates.length === 3 ? " v2-cs-stat-row--3" : "")
              }
            >
              {estimates.map((it, i) => (
                <div key={i} className="v2-cs-stat">
                  <div
                    className="v2-eyebrow"
                    style={{ fontSize: 12, marginBottom: 6 }}
                  >
                    Estimated
                  </div>
                  <div className="v2-cs-stat-value">
                    {it.before}
                    {it.unit} → {it.after}
                    {it.unit}
                  </div>
                  <div className="v2-cs-stat-label">
                    {it.label} — {it.tag}
                  </div>
                  {it.solves && (
                    <div className="v2-cs-stat-solves">Solves: {it.solves}</div>
                  )}
                  <div className="v2-cs-stat-solves">
                    How estimated: {it.note}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {demos.length > 0 && (
        <div
          style={{
            padding: "48px 0",
            borderTop: "1px solid var(--v2-border)",
            textAlign: "center",
          }}
        >
          <h3
            style={{
              fontSize: 28,
              fontWeight: 800,
              color: "var(--v2-deep-forest)",
              margin: "0 0 20px",
            }}
          >
            Try the live demo
          </h3>
          <div className="v2-cs-demos v2-cs-demos--center">
            {demos.map((d) => (
              <a
                key={d.url}
                href={d.url}
                target="_blank"
                rel="noopener noreferrer"
                className="v2-btn-primary"
                style={{ display: "inline-block", ...demoStyle }}
              >
                {d.label || "Try the Interactive Demo ↗"}
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Prev / Next */}
      <div className="v2-cs-prevnext">
        <a
          href={"/project/" + prev.id + "/"}
          onClick={(e) => {
            e.preventDefault();
            onOpen(prev);
          }}
        >
          <div style={{ fontSize: 17, color: "var(--v2-slate)" }}>
            ← Previous
          </div>
          <div
            style={{
              fontSize: 21,
              fontWeight: 700,
              color: "var(--v2-deep-forest)",
            }}
          >
            {shortTitle(prev)}
          </div>
        </a>
        <a
          href={"/project/" + next.id + "/"}
          style={{ textAlign: "right" }}
          onClick={(e) => {
            e.preventDefault();
            onOpen(next);
          }}
        >
          <div style={{ fontSize: 17, color: "var(--v2-slate)" }}>
            Next Case Study →
          </div>
          <div
            style={{
              fontSize: 21,
              fontWeight: 700,
              color: "var(--v2-deep-forest)",
            }}
          >
            {shortTitle(next)}
          </div>
        </a>
      </div>
    </div>
  );
}

/* ── Page: About / Experience ── */
const SKILL_ICONS = {
  "User Research": (
    <>
      <circle cx="20" cy="20" r="13" />
      <path d="M30 30 L42 42" />
      <circle cx="20" cy="16" r="4" />
      <path d="M12.5 27 C14 22 26 22 27.5 27" />
    </>
  ),
  "UI Design": (
    <>
      <rect x="5" y="8" width="38" height="32" rx="3" />
      <path d="M5 17 H43" />
      <rect x="10" y="22" width="12" height="13" rx="1.5" />
      <path d="M27 23 H38" />
      <path d="M27 29 H38" />
      <path d="M27 35 H34" />
    </>
  ),
  "Design Systems": (
    <>
      <rect x="7" y="7" width="14" height="14" rx="2" />
      <circle cx="34" cy="14" r="7" />
      <path d="M14 27 L21 41 H7 Z" />
      <path d="M34 26 L42 34 L34 42 L26 34 Z" />
    </>
  ),
  "Advanced Prototyping": (
    <>
      <rect x="15" y="4" width="18" height="40" rx="4" />
      <path d="M21 9 H27" />
      <path d="M20 30 L24 21 L28 30" />
      <path d="M21.5 27 H26.5" />
      <path d="M6 18 L10 24 L6 30" />
      <path d="M42 18 L38 24 L42 30" />
    </>
  ),
  "Vibe Coding": (
    <>
      <path d="M14 16 L5 25 L14 34" />
      <path d="M26 16 L35 25 L26 34" />
      <path d="M39 4 L40.8 9.2 L46 11 L40.8 12.8 L39 18 L37.2 12.8 L32 11 L37.2 9.2 Z" />
      <path d="M20 38 H32" />
    </>
  ),
  "Front End Skills": (
    <>
      <rect x="4" y="8" width="40" height="32" rx="3" />
      <path d="M4 17 H44" />
      <path d="M18 23 L12 29 L18 35" />
      <path d="M30 23 L36 29 L30 35" />
      <path d="M26 22 L22 36" />
    </>
  ),
  "AI Assisted Workflow": (
    <>
      <path d="M20 6 L23.5 16.5 L34 20 L23.5 23.5 L20 34 L16.5 23.5 L6 20 L16.5 16.5 Z" />
      <path d="M37 26 L38.8 31.2 L44 33 L38.8 34.8 L37 40 L35.2 34.8 L30 33 L35.2 31.2 Z" />
      <path d="M8 38 H20" />
      <path d="M8 43 H15" />
    </>
  ),
  "Product Strategy": (
    <>
      <path d="M8 38 C8 28 22 34 22 24 C22 14 40 20 40 10" />
      <circle cx="8" cy="38" r="3" />
      <circle cx="22" cy="24" r="2.5" />
      <circle cx="40" cy="10" r="3" />
    </>
  ),
};
function SkillThumb({ title }) {
  return (
    <div className="v2-skill-thumb">
      <svg
        viewBox="0 0 48 48"
        width="48"
        height="48"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {SKILL_ICONS[title]}
      </svg>
    </div>
  );
}

function AboutV2({ experience }) {
  const designCraft = [
    {
      title: "User Research",
      desc: "Talking to users and turning what I hear into clear problems and personas that guide the design.",
    },
    {
      title: "UI Design",
      desc: "Designing clean, responsive screens with attention to hierarchy, readability, and accessibility.",
    },
    {
      title: "Design Systems",
      desc: "Defining colors, typography, and reusable components so every screen stays consistent.",
    },
    {
      title: "Advanced Prototyping",
      desc: "Building prototypes in real code that run on a phone like a finished app, so flows can be tested before development starts.",
    },
  ];
  const productStrategy = [
    {
      title: "Vibe Coding",
      desc: "Turning ideas into working products with AI coding tools like Claude Code, Gemini, and Codex, guided by clear design intent.",
    },
    {
      title: "Front End Skills",
      desc: "Reading and writing HTML, CSS, and JavaScript, so designs are realistic to build and handoff is smoother.",
    },
    {
      title: "AI Assisted Workflow",
      desc: "Using AI to speed up research synthesis, writing, and exploration, while keeping judgment and taste in human hands.",
    },
    {
      title: "Product Strategy",
      desc: "Working with the team to decide what gets built first by weighing user value against effort.",
    },
  ];
  const productAnalysis = [
    "Roadmapping and prioritization",
    "Backlog and user stories",
    "Requirements and process mapping",
    "SQL and data analysis",
    "A/B testing",
  ];
  const tools = [
    "Figma",
    "Jira",
    "SQL",
    "SQL Server",
    "DBeaver",
    "Google Analytics",
    "Notion",
    "Miro",
    "Github",
    "Claude Code",
    "Gemini",
    "Codex",
  ];
  // Tools with a file in tool-logos/. The rest show as text-only chips.
  const toolLogos = [
    "Figma",
    "Jira",
    "Notion",
    "Miro",
    "Github",
    "Claude Code",
    "Gemini",
    "Codex",
  ];

  return (
    <div className="v2-container" style={{ paddingBottom: 48 }}>
      <div
        className={
          "v2-about-preview" + (HEADSHOT ? "" : " v2-about-preview--solo")
        }
        style={{ padding: "96px 0 64px" }}
      >
        {HEADSHOT && (
          <img className="v2-about-photo" src={HEADSHOT} alt="Bob Ellson" />
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div className="v2-eyebrow">About Me</div>
          <h1
            style={{
              fontSize: 47,
              fontWeight: 800,
              color: "var(--v2-deep-forest)",
              margin: 0,
              lineHeight: 1.25,
            }}
          >
            Bridging business priorities with elegant interface logic.
          </h1>
          <p className="v2-body" style={{ margin: 0 }}>
            Product Designer in Jakarta. 6+ years taking B2B and mobile products
            from 0 to 1.
          </p>
          <p className="v2-body" style={{ margin: 0 }}>
            At Kalbe Group I work as Product Designer / Manager on POS and CRM
            systems. Before that, as Junior Product Manager at Lakuemas, I
            launched a subscription program for a digital gold platform that
            made IDR 300 million in revenue in its first month, twice the
            initial target. I also automated KYC verification, which cut fraud
            incidents by 20%.
          </p>
          <p className="v2-body" style={{ margin: 0 }}>
            I believe good design only matters when it solves a real problem for
            users and for the business. For 6+ years I have designed SaaS
            dashboards, mobile apps, and the design systems behind them.
          </p>
          <p className="v2-body" style={{ margin: 0 }}>
            My process starts with research, moves through quick prototypes, and
            ends with a design the team can build with confidence.
          </p>
          <a
            href="resume.pdf"
            download
            className="v2-btn-primary"
            style={{ alignSelf: "flex-start" }}
          >
            Download resume ↓
          </a>
        </div>
      </div>

      <div id="experience" style={{ padding: "48px 0" }}>
        <h2 className="v2-h2">Professional Experience</h2>
        {experience.map((e, i) => (
          <div key={i} className="v2-timeline-item">
            <div style={{ fontSize: 18, color: "var(--v2-slate)" }}>
              {e.dates}
            </div>
            <div>
              <div
                style={{
                  fontSize: 23,
                  fontWeight: 700,
                  color: "var(--v2-ink)",
                }}
              >
                {e.role}
              </div>
              <div
                style={{ fontSize: 20, color: "var(--v2-slate)", marginTop: 4 }}
              >
                {e.co}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div id="skills" style={{ padding: "48px 0" }}>
        <h2 className="v2-h2" style={{ marginBottom: 32 }}>
          Skills &amp; Expertise
        </h2>
        <div style={{ marginBottom: 48 }}>
          <div className="v2-skills-col-title">Product &amp; Analysis</div>
          <div className="v2-tools-row">
            {productAnalysis.map((s) => (
              <span key={s} className="v2-tool-chip">
                {s}
              </span>
            ))}
          </div>
        </div>
        <div className="v2-skills-grid">
          <div>
            <div className="v2-skills-col-title">Design &amp; Craft</div>
            {designCraft.map((s, i) => (
              <div key={i} className="v2-skill-item">
                <SkillThumb title={s.title} />
                <div>
                  <div style={{ fontSize: 23, fontWeight: 700 }}>{s.title}</div>
                  <div
                    style={{
                      fontSize: 14,
                      color: "var(--v2-slate)",
                      marginTop: 6,
                      lineHeight: 1.5,
                    }}
                  >
                    {s.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div>
            <div className="v2-skills-col-title">AI &amp; Build</div>
            {productStrategy.map((s, i) => (
              <div key={i} className="v2-skill-item">
                <SkillThumb title={s.title} />
                <div>
                  <div style={{ fontSize: 23, fontWeight: 700 }}>{s.title}</div>
                  <div
                    style={{
                      fontSize: 14,
                      color: "var(--v2-slate)",
                      marginTop: 6,
                      lineHeight: 1.5,
                    }}
                  >
                    {s.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "48px 0" }}>
        <h2 className="v2-h2" style={{ marginBottom: 24 }}>
          Core Tools &amp; Technologies
        </h2>
        <div className="v2-tools-row">
          {tools.map((t) => (
            <span key={t} className="v2-tool-chip">
              {toolLogos.includes(t) && (
                <img
                  src={
                    "tool-logos/" +
                    t.toLowerCase().replace(/ /g, "-") +
                    ".svg?v=2"
                  }
                  alt=""
                  width="20"
                  height="20"
                />
              )}
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ── Router / App ── */
function parseRouteV2() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const projectMatch = path.match(/^\/project\/([^/]+)$/);
  if (projectMatch) {
    const id = decodeURIComponent(projectMatch[1]);
    const target = (window.MERGED || {})[id];
    if (!target) return { page: "project", id };
    history.replaceState(null, "", "/project/" + target + "/");
    return { page: "project", id: target };
  }
  if (path === "/work") return { page: "work" };
  if (path === "/about") return { page: "about" };
  if (path === "/" || path === "/index.html") return { page: "home" };
  return { page: "notfound" };
}

function NotFoundV2({ onNav }) {
  return (
    <div
      className="v2-container"
      style={{ padding: "120px var(--v2-gutter) 120px", minHeight: "50vh" }}
    >
      <h1
        style={{
          fontSize: "clamp(36px, 8vw, 62px)",
          fontWeight: 800,
          color: "var(--v2-deep-forest)",
          margin: "0 0 16px",
        }}
      >
        Page not found
      </h1>
      <p className="v2-body" style={{ margin: "0 0 32px" }}>
        This page does not exist or has moved.
      </p>
      <a href="/" className="v2-btn-primary" onClick={(e) => onNav(e, "/")}>
        Back to home
      </a>
    </div>
  );
}

function AppV2() {
  const projects = window.PROJECTS;
  const experience = window.EXPERIENCE || [];
  const [route, setRoute] = React.useState(parseRouteV2());

  React.useEffect(() => {
    const sync = () => setRoute(parseRouteV2());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  const navigate = (href) => {
    const [path, hash] = href.split("#");
    history.pushState(null, "", href);
    setRoute(parseRouteV2());
    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      });
    }
  };
  const onNav = (e, href) => {
    if (href.startsWith("/#")) {
      e.preventDefault();
      if (route.page !== "home") navigate("/");
      requestAnimationFrame(() => navigate(href));
      return;
    }
    e.preventDefault();
    navigate(href);
  };
  const onOpen = (p) => navigate("/project/" + p.id + "/");

  const activeProject =
    route.page === "project" ? projects.find((p) => p.id === route.id) : null;
  const notFound =
    route.page === "notfound" || (route.page === "project" && !activeProject);

  React.useEffect(() => {
    const base = "Bob Ellson";
    if (notFound) document.title = "Page not found | " + base;
    else if (activeProject) document.title = activeProject.title + " | " + base;
    else if (route.page === "work") document.title = "All Work | " + base;
    else if (route.page === "about")
      document.title = "About, Skills & Experience | " + base;
    else document.title = base + " | Product Designer";
  }, [route, activeProject, notFound]);

  return (
    <div className="v2">
      <HeaderNavV2
        route={route.page === "project" ? "work" : route.page}
        onNav={onNav}
      />
      <div key={route.page + (route.id || "")} className="v2-page">
        {route.page === "home" && (
          <HomeV2 projects={projects} onOpen={onOpen} onNav={onNav} />
        )}
        {route.page === "work" && (
          <WorkIndexV2 projects={projects} onOpen={onOpen} />
        )}
        {route.page === "about" && <AboutV2 experience={experience} />}
        {route.page === "project" && activeProject && (
          <CaseStudyV2
            project={activeProject}
            projects={projects}
            onOpen={onOpen}
          />
        )}
        {notFound && <NotFoundV2 onNav={onNav} />}
      </div>
      <FooterV2 />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<AppV2 />);
