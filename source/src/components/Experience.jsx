import React from "react";
import "../css/Experience.css";
import { experiences } from "../siteConfig";
export default function Experience() {
  return <section className="experience" id="experience">
    <div className="card-title">Experience</div>
    <div className="experience-grid">{experiences.map(item => <article className="experience-summary" key={item.organization}>
      <span className="experience-initial" aria-hidden="true">{item.organization[0]}</span>
      <div><h3>{item.organization}</h3><p>{item.role}</p></div>
    </article>)}</div>
  </section>;
}
