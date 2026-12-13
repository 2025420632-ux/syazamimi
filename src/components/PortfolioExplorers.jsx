import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, ArrowLeft, ArrowRight, Search, X, Award, CalendarDays, Clock3, Tag, BookOpen, Code2, Sparkles, Users, ChevronDown } from 'lucide-react';
import { profile, projects, experience, skillGroups, achievements, articles } from '../data/portfolio';

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const update = () => setVisible(window.scrollY > 450); update(); window.addEventListener('scroll', update, { passive: true }); return () => window.removeEventListener('scroll', update); }, []);
  return visible && <button className="back-to-top" aria-label="Scroll to top" onClick={() => { window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }); document.querySelector('.site-header a')?.focus({ preventScroll: true }); }}><ArrowUp size={20}/><span>Top</span></button>;
}
function SectionHeading({ label, title, text }) { return <div className="explore-heading"><p className="eyebrow"><span/>{label}</p><h2>{title}</h2>{text && <p>{text}</p>}</div>; }
function Chips({ values, selected, onChange, label, counts }) { return <div className="explore-chips" aria-label={label}>{values.map(value => <button key={value} className={value === selected ? 'chip selected' : 'chip'} onClick={() => onChange(value)} aria-pressed={value === selected}>{value}{counts && <span>{counts[value] || 0}</span>}</button>)}</div>; }

export function ExperienceSection() {
  const [selected, setSelected] = useState('All years');
  const yearOf = item => item.year || 'To confirm';
  const years = [...new Set(experience.map(yearOf))].sort((a, b) =>
    a === 'To confirm' ? 1 : b === 'To confirm' ? -1 : b.localeCompare(a)
  );

  const categories = [
    { key: 'Professional Experience', title: 'Professional Experience' },
    { key: 'Co-curricular Experience', title: 'Co-curricular Experience' }
  ];

  const visibleYears = selected === 'All years' ? years : [selected];

  return (
    <section id="experience" className="about-section-block" aria-labelledby="experience-heading">
      <div className="explore-heading">
        <p className="eyebrow"><span />LEARNING THROUGH DOING</p>
        <h2 id="experience-heading">Experience.</h2>
        <p>Professional work and co-curricular involvement, shown separately.</p>
      </div>

      <Chips
        values={['All years', ...years]}
        selected={selected}
        onChange={setSelected}
        label="Filter experience by year"
      />

      <p className="sr-only" aria-live="polite">
        {selected === 'All years'
          ? experience.length
          : experience.filter(item => yearOf(item) === selected).length} experiences shown
      </p>

      {categories.map(category => {
        const categoryItems = experience.filter(item => item.type === category.key);

        if (!categoryItems.length) return null;

        return (
          <section
            className="experience-category"
            key={category.key}
            aria-label={category.title}
          >
            <div className="explore-heading">
              <h3>{category.title}</h3>
            </div>

            <div className="year-groups">
              {visibleYears.map(year => {
                const yearItems = categoryItems.filter(item => yearOf(item) === year);

                if (!yearItems.length) return null;

                return (
                  <section className="year-group" key={year} aria-label={`${year} experience`}>
                    <div className="year-marker">
                      <span>{year}</span>
                      <small>{yearItems.length} experiences</small>
                    </div>

                    <div className="year-entries">
                      {yearItems.map(item => (
                        <details className="experience-entry" key={item.id}>
                          <summary>
                            <div>
                              <span className="entry-type">{item.type}</span>
                              <h3>{item.organization}</h3>
                              <p>{item.title}</p>
                              <span className="entry-date">{item.dates}</span>
                            </div>
                            <ChevronDown className="expand-icon" size={20} />
                          </summary>

                          <div className="experience-body">
                            <h4 className="responsibility-label">Responsibilities & contributions</h4>
                            <ul className="resume-bullets">
                              {(item.responsibilities || [item.description]).map(point => (
                                <li key={point}>{point}</li>
                              ))}
                            </ul>

                            {item.image && (
                              <a
                                href={item.image}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`Open photo: ${item.organization}`}
                              >
                                <img
                                  src={item.image}
                                  alt={`${item.organization} programme photo`}
                                  loading="lazy"
                                />
                              </a>
                            )}
                          </div>
                        </details>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          </section>
        );
      })}
    </section>
  );
}
export function SkillSection() {
  const icons = [Code2, Sparkles, Users];
  return <section id="skills" className="about-section-block" aria-labelledby="skills-heading"><div className="explore-heading"><p className="eyebrow"><span/>MY TOOLKIT</p><h2 id="skills-heading">Skills with purpose.</h2><p>Technical capabilities and the human skills behind the work.</p></div><div className="three-grid">{skillGroups.map((group, i) => { const Icon = icons[i % icons.length]; return <article className="skill-card" key={group.title}><Icon size={28}/><span className="card-index">0{i + 1}</span><h3>{group.title}</h3><p>{group.description}</p><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>; })}</div></section>;
}
export function ProjectExplorer({ Card }) {
  const [category, setCategory] = useState('All work');
  const [status, setStatus] = useState('All stages');
  const [query, setQuery] = useState('');
  const categories = ['All work', ...new Set(projects.map(p => p.group))];
  const counts = Object.fromEntries(categories.map(c => [c, projects.filter(p => c === 'All work' || p.group === c).length]));
  const shown = projects.filter(p => (category === 'All work' || p.group === category) && (status === 'All stages' || p.stage === status) && [p.title, p.description, p.group, ...p.technologies].join(' ').toLowerCase().includes(query.toLowerCase()));
  function reset() { setCategory('All work'); setStatus('All stages'); setQuery(''); }
  return <><div className="project-controls"><div className="collection-intro"><span className="collection-number">{String(projects.length).padStart(2, '0')}</span><div><strong>A collection of curiosity</strong><p>Explore by discipline, or follow an idea.</p></div></div><Chips values={categories} selected={category} onChange={setCategory} label="Project disciplines" counts={counts}/><div className="search-toolbar"><label className="search-field"><Search size={18}/><span className="sr-only">Search projects</span><input type="search" placeholder="Search projects or tools…" value={query} onChange={e => setQuery(e.target.value)}/></label><label className="stage-select"><span>Stage</span><select value={status} onChange={e => setStatus(e.target.value)}><option>All stages</option><option>Portfolio work</option><option>In development</option></select></label></div></div><div className="results-heading"><p aria-live="polite">{shown.length} {shown.length === 1 ? 'project' : 'projects'}<span> / {category}</span></p>{(category !== 'All work' || status !== 'All stages' || query) && <button onClick={reset}>Reset filters <X size={14}/></button>}</div><div className="project-grid">{shown.map(p => <div key={p.id} className="classified-project"><span className={p.stage === 'In development' ? 'stage-badge development' : 'stage-badge'}>{p.stage}</span><Card project={p}/></div>)}</div>{!shown.length && <div className="empty-results"><Search/><h2>No projects match just yet.</h2><p>Try another keyword or discipline.</p><button className="button" onClick={reset}>Show all projects</button></div>}</>;
}
export function AchievementExplorer() {
  const [filter, setFilter] = useState('All milestones');
  const categories = ['All milestones', ...new Set(achievements.map(a => a.type))];
  const shown = achievements.filter(a => filter === 'All milestones' || a.type === filter).sort((a,b) => b.year - a.year);
  return <><Chips values={categories} selected={filter} onChange={setFilter} label="Filter milestones"/><p className="milestone-count" aria-live="polite">{shown.length} moments on the journey</p><div className="milestone-timeline">{shown.map((a, i) => <article className="milestone" key={a.title}><div className="milestone-year"><span>{a.year}</span><i aria-hidden="true"/></div><details className="milestone-card" key={filter + a.title}><summary><span className="milestone-icon"><Award size={22}/></span><span className="milestone-title"><span className="entry-type">{a.type} · {a.date}</span><h2>{a.title}</h2><span className="milestone-issuer">{a.issuer}</span></span><ChevronDown className="expand-icon" size={20}/></summary><div className="milestone-content"><p>{a.description}</p>{a.image && <a href={a.image} target="_blank" rel="noreferrer" aria-label={'View image: ' + a.title}><img src={a.image} alt={a.title} loading="lazy"/></a>}{a.url && <a className="text-link" href={a.url} target="_blank" rel="noreferrer">Read publication <ArrowUpRight size={17}/></a>}</div></details></article>)}</div></>;
}
const formattedDate = date => new Intl.DateTimeFormat('en-MY', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date + 'T00:00:00Z'));
const readingTime = article => Math.max(1, Math.ceil(article.paragraphs.join(' ').split(/\s+/).length / 200));
function ArticleMeta({ article }) { return <div className="blog-meta"><span><CalendarDays size={14}/><time dateTime={article.date}>{formattedDate(article.date)}</time></span><span><Clock3 size={14}/>{readingTime(article)} min read</span></div>; }
export function BlogListing() {
  const [params, setParams] = useSearchParams();
  const tag = params.get('tag') || 'All stories';
  const setTag = value => setParams(value === 'All stories' ? {} : { tag: value }, { preventScrollReset: true });
  const [query, setQuery] = useState('');
  const tags = ['All stories', ...new Set(articles.flatMap(a => a.tags))];
  const shown = articles.filter(a => (tag === 'All stories' || a.tags.includes(tag)) && [a.title, a.excerpt, ...a.tags].join(' ').toLowerCase().includes(query.toLowerCase()));
  return <><div className="journal-toolbar"><label className="search-field"><Search size={18}/><span className="sr-only">Search stories</span><input type="search" placeholder="Find a story…" value={query} onChange={e => setQuery(e.target.value)}/></label><span className="journal-label"><BookOpen size={17}/> THE PERSONAL JOURNAL</span></div><Chips values={tags} selected={tag} onChange={setTag} label="Filter stories by tag"/><p className="milestone-count" aria-live="polite">{shown.length} stories {tag !== 'All stories' && 'tagged ' + tag}</p><div className="journal-grid">{shown.map((article,i) => <article key={article.slug} className={'journal-card ' + (i === 0 ? 'journal-featured' : '')}><Link to={'/blog/' + article.slug} className="journal-image" aria-label={'Read ' + article.title}><img src={article.image} alt="" loading="lazy"/>{i === 0 && <span>START READING</span>}</Link><div className="journal-card-body"><ArticleMeta article={article}/><Link to={'/blog/' + article.slug}><h2>{article.title}</h2></Link><p>{article.excerpt}</p><div className="blog-tags">{article.tags.map(t => <button key={t} onClick={() => setTag(t)} aria-pressed={tag === t}>#{t}</button>)}</div><Link className="text-link" to={'/blog/' + article.slug}>Read story <ArrowUpRight size={17}/></Link></div></article>)}</div>{!shown.length && <div className="empty-results"><BookOpen/><h2>No stories found.</h2><button className="button" onClick={() => {setTag('All stories');setQuery('');}}>Show all stories</button></div>}</>;
}
export function BlogArticle({ NotFound }) {
  const { slug } = useParams();
  const article = articles.find(a => a.slug === slug);
  if (!article) return <NotFound/>;
  const related = articles.filter(a => a.slug !== slug && a.tags.some(t => article.tags.includes(t))).slice(0,2);
  return <article className="container page journal-detail"><Link className="text-link" to="/blog"><ArrowLeft size={17}/>Back to the journal</Link><header className="journal-article-header"><div className="blog-tags">{article.tags.map(t => <Link key={t} to={'/blog?tag=' + encodeURIComponent(t)}>#{t}</Link>)}</div><h1>{article.title}</h1><p className="article-deck">{article.excerpt}</p><div className="author-line"><img src={profile.portrait} alt=""/><div><strong>{profile.name}</strong><ArticleMeta article={article}/></div></div></header><figure className="journal-article-cover"><img src={article.image} alt={article.title}/></figure><div className="journal-reading"><div className="reading-side"><span>PERSONAL JOURNAL</span><span>{String(articles.indexOf(article) + 1).padStart(2,'0')} / REFLECTIONS</span></div><div className="article-prose">{article.paragraphs.map((p,i) => <p key={i}>{p}</p>)}<div className="article-signoff"><span>Thanks for reading.</span><strong>— {profile.name}</strong></div><div className="blog-tags">{article.tags.map(t => <Link key={t} to={'/blog?tag=' + encodeURIComponent(t)}><Tag size={12}/>{t}</Link>)}</div></div></div>{related.length > 0 && <section className="related-stories"><SectionHeading label="KEEP EXPLORING" title="Another page in the journal."/><div>{related.map(a => <Link to={'/blog/' + a.slug} key={a.slug}><span>{a.tags[0]}</span><h3>{a.title}</h3><ArrowUpRight size={21}/></Link>)}</div></section>}</article>;
}

