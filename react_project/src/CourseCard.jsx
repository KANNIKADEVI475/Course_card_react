import mern from "./assets/course_card_MernStack.png";
import dsa from "./assets/course_card_DSA.png"
import java from "./assets/course_card_Java.png"
import react from "./assets/course_card_react.png";
import js from "./assets/course_card_js.png";


function CourseCard() {
    return (
      <div className="courseCard">
        <div className="card">
          <img alt="MernStack" src={mern}></img>
          <h2>Introduction to Mern Stack</h2>
          <p>Kannikadevi.P, IBM</p>
          <p>
            <span className="rating">⭐⭐⭐⭐⭐ 5.0</span>
            <span> | 7 Hr</span>
          </p>
          <h4>₹499</h4>
        </div>

        <div className="card">
          <img alt="DSA" src={dsa}></img>
          <h2>Introduction to DSA</h2>
          <p>Karthiga.R, Google</p>
          <p>
            <span className="rating">⭐⭐⭐⭐ 4.0</span>
            <span> | 12 Hr</span>
          </p>
          <h4>₹499</h4>
        </div>

        <div className="card">
          <img alt="Java" src={java}></img>
          <h2>Introduction to Java</h2>
          <p>Kamalini.K, Microsoft</p>
          <p>
            <span className="rating">⭐⭐⭐ 3.0</span>
            <span> | 24 Hr</span>
          </p>
          <h4>₹499</h4>
        </div>

        <div className="card">
          <img alt="React" src={react}></img>
          <h2>Introduction to React</h2>
          <p>Loghasree.G.S, ZOHO</p>
          <p>
            <span className="rating">⭐⭐⭐⭐ 4.0</span>
            <span> | 6 Hr</span>
          </p>
          <h4>₹499</h4>
        </div>

        <div className="card">
          <img alt="JS" src={js}></img>
          <h2>Introduction to JavaScript</h2>
          <p>Nivetha, Tesla</p>
          <p>
            <span className="rating">⭐⭐⭐⭐⭐ 5.0</span>
            <span> | 14 Hr</span>
          </p>
          <h4>₹499</h4>
        </div>
      </div>
    );
}
export default CourseCard