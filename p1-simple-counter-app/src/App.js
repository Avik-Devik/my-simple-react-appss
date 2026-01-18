// import logo from './logo.svg';
import './App.css';
import BioData from './BioData';


function App() {
  return (
    <div className="App">
      <div className="bio-data">
        <div className="personal-info">
          <h2>
            Avik Kumar Das
          </h2>
          <p>Email: avikdas226122@gmail.com</p>
          <p>Phone: 6788678786873</p>
        </div>
        <div className="social-media">
          <h3>Social Media</h3>
          <p>
            linkedin: AvikDas
          </p>
          <p>
            facebook: Avik Das
          </p>
          <p>
            twitter: istAvik
          </p>
        </div>
        <div className="skills">
          <h3>Skills</h3>
          <ul>
            <li>HTML</li>
            <li>CSS</li>
            <li>Js</li>
          </ul>
        </div>
      </div>
      <hr />
      <BioData 
      name= 'Siam Panda'
      email= 'siam@gmail.com'
      phone= '019434324'
      linkedin= 'linkedin/pandasaim'
      facebook= 'Abu Siam'
      twitter= 'twitter/istSiam'
      skills= {['Js', 'Ts', 'React', 'Django']}
      />
    </div>
  );
}

export default App;
