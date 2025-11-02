import Header from "./Header";
import { useEffect, useState } from 'react';
import commercialbanner from '../images/commercialbanner.jpg';
import Footer from "./Footer";
import { FaUser, FaMobileAlt, FaEnvelope, FaComments } from "react-icons/fa";
import { Link } from "react-router-dom";

const Commercial = () => {
  const [inputs, setInputs] = useState({});

  const handleChange = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setInputs(values => ({ ...values, [name]: value }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    console.log(inputs);
  };

  const [isSticky, setSticky] = useState(true);

  const handleScroll = () => {
    if (window.scrollY > 50) {
      setSticky(false);
    } else {
      setSticky(true);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return (
    <>

      <div className='residential-header'>
        <Header></Header>
        <div className={isSticky ? 'residential-header' + ' ' + 'row align-items-center pt-3' : 'residential-header-fixed' + ' ' + 'row align-items-center pt-3'}></div>
      </div>
      <div className="banner-container position-relative">
        <img src={commercialbanner} alt="Banner" style={{ width: '100%', height: '400px', objectFit: 'cover' }} />

        <div className="banner-text position-absolute"
          style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', color: '#fff', zIndex: 9 }}>
          <h1 className="fw-bold text-uppercase font">commercial projects</h1>
          <p>WE CEMENT RELATIONSHIPS THAT GO BEYOND BRICK & MORTAR</p>
          <ol className="breadcrumb">
                        <li className="breadcrumb-item ">
                           <Link to="/home" style={{color:"#fff"}}>HOME</Link>
                        </li>
                        <li className="breadcrumb-item active " aria-current="about" >
                          <Link className='fwcolor'>COMMERCIAL</Link>
                        </li>
                    </ol>
        </div>
      </div>

       <div className="container text-center">
                <div className="px-4 py-5" style={{
                    maxWidth: "550px", margin: "auto",
                    background: "linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%)",
                    borderRadius: "20px",
                    boxShadow: "0 8px 25px rgba(0, 0, 0, 0.1)",
                    transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                    onMouseOver={(e) => {
                        e.currentTarget.style.transform = "translateY(-5px)";
                        e.currentTarget.style.boxShadow = "0 12px 35px rgba(0,0,0,0.15)";
                    }}
                    onMouseOut={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "0 8px 25px rgba(0,0,0,0.1)";
                    }} >
                    <h2
                        className="mb-3"
                        style={{
                            fontWeight: "700",
                            fontSize: "26px",
                            color: "#222",
                        }} >
                        Let’s Build Your Dream Home
                    </h2>
                    <p className="pb-3" style={{
                        color: "#444", maxWidth: "400px", margin: "auto", lineHeight: "1.5",
                    }} >
                        Ready to take the next step? Reach out to explore our residential
                        projects and find your perfect space.
                    </p>

                    <Link to="/contactpage" className="project-btn position-relative d-inline-block me-3 fw-bold px-3 rounded py-2"
                        style={{ overflow: "hidden", zIndex: "1", transition: "color 0.4s ease", color: "#fff" }}>
                        CONTACT US </Link>
                </div>
            </div>


      <div className='spacer'></div>
      <Footer></Footer>
    </>
  )
}
export default Commercial;