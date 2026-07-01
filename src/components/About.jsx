import { SectionNav } from './SectionNav'

export function About() {
  return (
    <section id="about">
      <div className="container h-100">
        <div className="row h-25 justify-content-md-center align-items-center">
          <SectionNav href="#welcome" label="Home" direction="up" />
        </div>
        <div className="row h-50 justify-content-md-center align-items-center">
          <div className="row h-100 justify-content-center align-items-center showUpBlue">
            <div className="col-lg-7">
              <p className="display-5">
                <b>DO</b> or <b>DO NOT</b>
              </p>
              <p className="display-6">There is no try!</p>
              <p className="seperator">
                Hey, I&apos;m Jorge Silva, I live in Lisbon and I&apos;m 31 years old.
                <br />
                <br />
                My journey began when I was 8 years old, when my family bought his first
                computer... Since then my passion grew, making me wonder how a simple line of
                code can change everything I see or enjoy. <br />
                On my journey I made a lot of websites (yeah... <b>Front Page</b>) and I began
                to go further, I&apos;ve challanged myself trying to learn more languages.
                <br />
                <br />
                Now, altought I&apos;m still learning, I&apos;ve achieved some feats like,{' '}
                <b>I made my own game</b>, well actually it was a project for a college
                discipline (AAV), but that made me proud of myself (I&apos;ll leave the link
                below).
                <br />
                <br />
                And I didn&apos;t stopped there... I&apos;ve entered in a contest (Game Jam)
                with a friend of mine, organized by Master-D and his students, with another game{' '}
                <b>Space Breaker Quantum Raccoon</b>. Having achieved first place.
                <br />
                <br />
                So at the momemnt I&apos;m taking classes at ISEL (Lisbon), in the Computer and
                Multimedia Engineering course.
                <br />
                <br />
                I&apos;m also finishing a course at Master-D in Game Development using Unity3D.
              </p>
            </div>
            <div className="col-lg-4">
              <div className="div-img-bg">
                <img
                  src="/assets/img/me.jpg"
                  className="img-fluid about-img"
                  alt="Jorge Silva"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="row h-25 justify-content-md-center align-items-center">
          <SectionNav href="#skills" label="Skills" direction="down" />
        </div>
      </div>
    </section>
  )
}
