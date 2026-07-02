const Footer = () => {
  return (
    <>
      <section className="main-footer">
        <div className="container">
          <div className="footwrap">
            <div className="foot-left">
              <p>
                 &copy; {new Date().getFullYear()} Gourab Bardhan. All Rights Reserved.
              </p>
            </div>
            <div className="foot-right">
              <h4>kolkata, india</h4>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Footer
