const ProCard = ({ image, title, link}) => {
  return (
    <>

    <div className='proj-card'>
        <div className="pro-img">
            <img src={image} alt="project-image" />
            <a href={link} rel="noopener noreferrer"  target="_blank" className="prolink">Visit Site <i className="fa-solid fa-right-to-bracket"></i></a>
        </div>
        <div className="space">
            <h3>{title}</h3>
        </div>
    </div>

      
    </>
  )
}

export default ProCard
