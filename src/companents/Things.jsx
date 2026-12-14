import {Link} from "react-router-dom"
import maqolaRasm from "../assets/Imags/hero.png"
function Things(){
  return(
    <section className="things-section">
      <div className="things-container">
        <div className="category-tabs-wrapper">
          <div className="category-tabs">
            <button className="category-tab active">All</button>
            <button className="category-tab">Technology</button>
            <button className="category-tab">Productivity</button>
            <button className="category-tab">Design</button>
          </div>
        </div>
        <div className="posts-grid">
          <article className="post-card">
            <div className="post-image">
              <img src={maqolaRasm} alt="The Future of Web Development"/>
              <span className="post-badge">Technology</span>
            </div>
            <div className="post-body">
              <div className="post-date">
                <span>📅</span>
                <span>Nov 20, 2025</span>
              </div>
              <h3>The Future of Web Development</h3>
              <p>Exploring the latest trends and technologies shaping the future of web development in 2024.</p>
              <Link to="/postDetails" className="read-more">Read more <span>→</span></Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
export default Things