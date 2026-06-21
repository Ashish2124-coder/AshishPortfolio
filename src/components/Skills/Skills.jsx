import SectionHeader from "../Shared/SectionHeader";
import RevealOnScroll from "../Shared/RevealOnScroll";
import { skillCategories } from "../../data/portfolioData";
import "./Skills.css";

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <SectionHeader
          eyebrow="Skills"
          title="Technical Skills"
          subtitle="Languages, frameworks, and tools used to design, build, and ship full stack applications."
        />

        <div className="skills__grid">
          {skillCategories.map((group, i) => (
            <RevealOnScroll key={group.category} delay={i * 0.07}>
              <div className="skill-card">
                <h3 className="skill-card__title">{group.category}</h3>
                <div className="skill-card__tags">
                  {group.skills.map((skill) => (
                    <span key={skill} className="skill-tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
