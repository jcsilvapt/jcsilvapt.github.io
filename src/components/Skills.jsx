import { skills } from '../data/skills'
import { SectionNav } from './SectionNav'

export function Skills() {
  return (
    <section id="skills">
      <div className="container h-100">
        <div className="row h-25 justify-content-md-center align-items-center">
          <SectionNav href="#about" label="About Me" direction="up" />
        </div>
        <div className="row h-50 justify-content-md-center align-items-center">
          <div className="row h-auto justify-content-md-center">
            <p className="display-5 text-center">
              My <b>Digital</b> Skills
            </p>
            <div className="widget-sep">
              <span></span>
            </div>
          </div>
          <div className="row h-100 justify-content-md-center">
            {skills.map(({ id, title, icon: Icon, description }) => (
              <div className="col" key={id}>
                <div className="Content-Box">
                  <div className="post-thumbnail">
                    <Icon className="iconSize iColor" aria-hidden="true" />
                  </div>
                  <h4 className="text-center">{title}</h4>
                  <div className="widget-sep"></div>
                  <p className="skill-description">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="row h-25 justify-content-md-center align-items-center">
          <SectionNav href="#experience" label="Experience" direction="down" />
        </div>
      </div>
    </section>
  )
}
