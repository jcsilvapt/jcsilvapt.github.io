import { projectGroups } from '../data/projects'
import { SectionNav } from './SectionNav'

export function Projects() {
  return (
    <section id="projects">
      <div className="container h-100">
        <div className="row h-25 justify-content-md-center align-items-center">
          <SectionNav href="#education" label="Education" direction="up" />
        </div>
        <div className="row h-50 justify-content-md-center align-items-center">
          <div className="row h-auto justify-content-md-center">
            <p className="display-5 text-center">
              <b>Project</b>folio
            </p>
            <div className="widget-sep">
              <span></span>
            </div>
          </div>
          <div className="row h-100 justify-content-md-center projects-grid">
            {projectGroups.map((group) => (
              <div className="col-sm-5 item" key={group.id}>
                <div className="row">
                  <div className="col-md-12 col-lg-5">
                    <img className="img-fluid" src={group.image} alt="" />
                  </div>
                  <div className="col">
                    <h3 className="name">{group.name}</h3>
                    <p className="description">
                      {group.links.map((link) => (
                        <span key={link.href}>
                          <a href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                            {link.label}
                          </a>
                          <br />
                        </span>
                      ))}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="row h-25 justify-content-md-center align-items-center">
          <SectionNav href="#welcome" label="Back to top" direction="down" />
        </div>
      </div>
    </section>
  )
}
