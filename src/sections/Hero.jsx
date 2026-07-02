import TypeWriter from "../components/type/TypeWriter"

const Hero = () => {
  return (
    <>
       
       <section className="main-banner">
        <div className="container">
          <div className="row banner-wrap">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="ban-img">
                <div className="my-img">
                  <img src="/images/grb.png" alt="my img" />
                </div>
                <div className="bank-text">
                  <h2>gourab bardhan</h2>
                  <h6>react frontend developer</h6>
                  <a href="mailto:gourabbardhan7@gmail.com" target="_blank" rel="noopener noreferrer" className="maiboxs">gourabbardhan7@gmail.com</a>
                  <p>Based in Bibarda, Bankura, West Bengal</p>
                  <div className="ban-social">
                    <a href="https://www.facebook.com/profile.php?id=61558705241123" rel="noopener noreferrer" target="_blank"  className="fab-soc"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="https://github.com/gourabbardhan" target="_blank" rel="noopener noreferrer" className="fab-soc"><i className="fa-brands fa-github"></i></a>
                    <a href="#" className="fab-soc"><i className="fa-brands fa-linkedin-in"></i></a>
                    <a href="https://wa.me/9083689681" target="_blank" rel="noopener noreferrer" className="fab-soc"><i className="fa-brands fa-whatsapp"></i></a>
                  </div>
                  <div className="con-wraps">
                    <a href="#" className="cv-show"><i className="fa-regular fa-file"></i> View My CV</a>
                    <a href="#" className="con-tx"><i className="fa-solid fa-phone"></i> My Contact</a>
                  </div>
                  
                </div>
              </div>
            </div>
            <div className="col-lg-8 col-md-6 col-sm-12">
              <div className="ban-txt">
                <div className="uiux"><i className="fa-solid fa-record-vinyl"></i> Currently Coding / Designing </div>
                <TypeWriter/>
                <h4>My Tech Stack:</h4>
                <div className="skillbadge">
                   <div className="tec-bad ta"><i className="fa-brands fa-html5"></i></div>
                   <div className="tec-bad tb"><i className="fa-brands fa-css"></i></div>
                   <div className="tec-bad tc"><i className="fa-brands fa-js"></i></div>
                   <div className="tec-bad td"><i className="fa-brands fa-react"></i></div>
                   <div className="tec-bad te"><i className="fa-brands fa-bootstrap"></i></div>
                   <div className="tec-bad tf"><i className="fa-brands fa-figma"></i></div>
                </div>
                <a href="#project" className="proexplo">Explore Projects</a>
              </div>
            </div>
          </div>
        </div>
       </section>

    </>
  )
}

export default Hero
