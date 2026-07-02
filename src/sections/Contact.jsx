import ContactForm from "../components/contact/ContactForm"

const Contact = () => {
  return (
    <>
    <section className="contact">
      <div className="container">
        <h2 data-aos="zoom-in" data-aos-duration="1000">Contact me</h2>
        <div className="row constrac">
          <div className="col-lg-5 col-md-5 col-sm-12">
            <div className="col-conl">
              <h3>Tell me about your project. I’ll respond as soon as possible.</h3>
              <div className="social-box" data-aos="fade-right" data-aos-duration="1500">
                <h4>Social</h4>
                <div className="social-wrap">
                  <a href="https://github.com/gourabbardhan" target="_blank" rel="noopener noreferrer" className="soc-txt">GitHub</a>
                  <a href="#" className="soc-txt">LinkedIn</a>
                  <a href="mailto:gourabbardhan7@gmail.com" target="_blank" rel="noopener noreferrer" className="soc-txt">Email</a>
                </div>
                <p>Preferred topics: web UI, Bootstrap layouts, responsive landing pages, and front-end logic.</p>
              </div>
            </div>
          </div>
          <div className="col-lg-7 col-md-7 col-sm-12">
            <div className="col-conr">
              <h4>Send a Message</h4>
              <ContactForm/>
            </div>
          </div>
        </div>
      </div>
    </section>
      
    </>
  )
}

export default Contact
