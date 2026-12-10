import React from 'react';

export default function ProjectContent({ project }) {
  const hasOutcome = project.outcome && !project.outcome.startsWith('[') && project.outcome !== project.note && !project.outcome.startsWith('In development');
  return <div className="project-resume-content">
    {project.demoAccounts?.length > 0 && <section className="project-demo-accounts"><p className="eyebrow">TRY THE PROJECT</p><h2>Demo accounts</h2><div className="demo-account-grid">{project.demoAccounts.map(account => <article className="demo-account" key={account.role}><h3>{account.role}</h3><dl><div><dt>Username</dt><dd><code>{account.username}</code></dd></div><div><dt>Password</dt><dd><code>{account.password}</code></dd></div></dl></article>)}</div></section>}
    <section className="project-contributions"><p className="eyebrow">MY CONTRIBUTIONS</p><h2>{project.stage === 'In development' ? 'What I’m developing' : 'Work & responsibilities'}</h2><p className="project-context">{project.context}</p><ul className="resume-bullets">{(project.contributions || [project.process]).map(point => <li key={point}>{point}</li>)}</ul></section>
    <aside className="project-notes"><span className="eyebrow">PROJECT AT A GLANCE</span><dl><div><dt>Discipline</dt><dd>{project.group}</dd></div><div><dt>Stage</dt><dd>{project.stage}</dd></div>{project.technologies.length > 0 && <div><dt>Tools & technologies</dt><dd className="project-tool-list">{project.technologies.map(tool => <span key={tool}>{tool}</span>)}</dd></div>}</dl>{hasOutcome && <div className="project-outcome"><h3>Outcomes & learnings</h3><p>{project.outcome}</p></div>}{project.note && <p className="verification-note">{project.note}</p>}</aside>
  </div>;
}

