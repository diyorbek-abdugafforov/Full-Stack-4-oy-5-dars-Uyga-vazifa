import {afzalliklar} from "../data/data"
function Whychoose(){
  return(
    <section className="features">
      <div className="features-container">
        <div className="features-header">
          <h2>Why Choose Blogify?</h2>
          <p>Built with modern technologies and best practices to provide the best blogging experience.</p>
        </div>
        <div className="features-grid">
          {afzalliklar.map((karta)=>(
            <div className="feature-card" key={karta.id}>
              <div className="feature-icon">
                <img src={karta.icon} alt={karta.title}/>
              </div>
              <h3>{karta.title}</h3>
              <p>{karta.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
export default Whychoose