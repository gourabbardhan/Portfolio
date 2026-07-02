import { useEffect, useState } from "react";
import ProCard from "./ProCard";

const ProjectCard = () => {

    const [cards, setCards] = useState([]);
    const [visibleCards, setVisibleCards] = useState(3);

            useEffect(() => {
        fetch("./data/port.json") 
            .then((res) => {
                if (!res.ok) {
                    throw new Error("HTTP error " + res.status);
                }
                return res.json();
            })
            .then((data) => setCards(data))
            .catch((err) => console.error(err));
    }, []);


    const handleMore = () => {
        setVisibleCards((prev) => prev + 3);
    };

    const handleBack = () => {
        setVisibleCards((prev) => Math.max(prev - 3, 3));
    };

  return (
    <>

    <div className="row prosscard">
                {cards.slice(0, visibleCards).map((procard) => (
                    <div key={procard.id} className="col-lg-4 col-md-6 col-sm-12">

                        <ProCard
                          image={procard.image}
                          title={procard.title}
                          link={procard.link}
                        />  
                    </div>
                ))}
            </div>

            <div className='disc-btn-wrap'>
                {visibleCards > 3 && (
                    <button onClick={handleBack} className="well-btnn">
                        Back
                    </button>
                )}

                {visibleCards < cards.length && (
                    <button onClick={handleMore} className="well-btnn">
                        Explore More <i className="fa-solid fa-right-long"></i>
                    </button>
                )}
            </div>

      
    </>
  )
}

export default ProjectCard
