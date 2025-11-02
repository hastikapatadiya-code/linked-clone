import Header from '../components/Header';
import bannerimg from '../images/2.jpg';
import { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { GrProjects } from "react-icons/gr";
import { IoLocationOutline } from "react-icons/io5";
import { TbSwimming } from "react-icons/tb";
import { Currentprojectslider } from './Residential';
import { FaCubes } from "react-icons/fa6";
import { MdOutlineContactPage } from "react-icons/md";
import { LiaBedSolid } from "react-icons/lia";
import feature from '../images/millenia-features.jpg';
import achieveimg1 from '../images/achieve1.png';
import achieveimg2 from '../images/achieve2.png';
import achieveimg3 from '../images/acheve3.png';
import achieveimg4 from '../images/acheve4.png';
import achieveimg5 from '../images/acheve5.png';
import achieveimg6 from '../images/acheve6.png';
import CountUp from 'react-countup';
import aboutimg1 from '../images/about1.webp';
import { Link } from "react-router-dom";
import Footer from './Footer';
import 'animate.css';
import { Testimonials } from './About';
import { FaRocket, FaUsers, FaMedal } from "react-icons/fa";
import designimg from '../images/1.webp';
import { motion } from 'framer-motion';


const Home = () => {
  const [isSticky, setSticky] = useState(true);
 useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);   
  const handleScroll = () => {
    if (window.scrollY > 300) {
      setSticky(false);
    } else {
      setSticky(true);
    }
  };

  const { ref: contentsRef, inView: contentsInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

 


  const { ref: featuresLeftRef, inView: featuresLeftInView } = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  const [leftAnimated, setLeftAnimated] = useState(false);

  useEffect(() => {
    if (featuresLeftInView && !leftAnimated) setLeftAnimated(true);
  }, [featuresLeftInView, leftAnimated]);

  const { ref: featuresRightRef, inView: featuresRightInView } = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  const [rightAnimated, setRightAnimated] = useState(false);

  useEffect(() => {
    if (featuresRightInView && !rightAnimated) setRightAnimated(true);
  }, [featuresRightInView, rightAnimated]);


  const { ref: achievementsRef, inView: achievementsInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const { ref: sectionRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const { ref: headingRef, inView: headingAnimated } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const { ref: blogRef, inView: blogInView } = useInView();
const { ref: featuresHeadingRef, inView: featuresHeadingInView } = useInView({
  triggerOnce: true,
  threshold: 0.2,
});
const { ref: achievementHeadingRef, inView: achievementHeadingInView } = useInView({
  triggerOnce: true,
  threshold: 0.2,
});
const { ref: whyChooseHeadingRef, inView: whyChooseHeadingInView } = useInView({
  triggerOnce: true,
  threshold: 0.2,
});

  const contentsData = [
    {
      id: 1,
      image: designimg,
      title: "House of Culture & Art",
      subtitle: "Graduation Project",
    },
    {
      id: 2,
      image: designimg,
      title: "Honar’s Sunken Courtyard",
      subtitle: "Academic work",
    },
    {
      id: 3,
      image: designimg,
      title: "Ekbatan’s Industrial Shed",
      subtitle: "Academic work",
    },
    {
      id: 4,
      image: designimg,
      title: "Modular Design",
      subtitle: "Academic works\nModular Design",
    },
    {
      id: 5,
      image: designimg,
      title: "Miscellaneous",
      subtitle: "Academic and Freelance works",
    },
    {
      id: 6,
      image: designimg,
      title: "Miscellaneous",
      subtitle: "Academic and Freelance works",
    }
  ];

  const data = [
    {
      img: achieveimg1,
      value: 97,
      label: "TOTAL PROJECTS"
    },
    {
      img: achieveimg2,
      value: 9,
      label: "ONGOING PROJECTS"
    },
    {
      img: achieveimg3,
      value: 81,
      label: "COMPLETED PROJECTS"
    },
    {
      img: achieveimg4,
      value: 7,
      label: "UPCOMING PROJECTS"
    },
    {
      img: achieveimg5,
      value: 43,
      label: "MILLION SQ FT DELIVERED"
    },
    {
      img: achieveimg6,
      value: 9,
      label: "MILLION SQ FT UNDER DEVELOPMENT"
    }
  ]
  const builderBlogs = [
    {
      title: "Step-by-step Guide for First-Time Homebuyers",
      description: "This guide will help new homebuyers understand budgeting, location selection, documentation, and more.",
      category: "Real Estate",
      author: "Hastika Patadiya",
      date: "4 Aug, 2025",
    },
    {
      title: "Step-by-step Guide for First-Time Homebuyers",
      description: "This guide will help new homebuyers understand budgeting, location selection, documentation, and more.",
      category: "Real Estate",
      author: "Hastika Patadiya",
      date: "4 Aug, 2025",
    },
    {
      title: "Step-by-step Guide for First-Time Homebuyers",
      description: "This guide will help new homebuyers understand budgeting, location selection, documentation, and more.",
      category: "Real Estate",
      author: "Hastika Patadiya",
      date: "4 Aug, 2025",
    }

  ];


  return (
    <>
    <Header></Header>
      {/* <div className='main-header'>
        <Header />
        <div className={isSticky ? 'main-header-title row align-items-center pt-3' : 'main-header-title-fixed row align-items-center pt-3'}></div>
      </div> */}

      <div className='position-relative'>
        <img src={bannerimg} alt="Banner" style={{ width: "100%", height: "500px", display: "block" }} />
        <div className='d-flex justify-content-center d-lg-block d-none position-absolute'
          style={{
            top: "100%",
            left: "30%",
            transform: "translate(-50%, -50%)",
            zIndex: 2
          }} >
          <Link to="/residential" className="banner-button me-3 px-3 py-3">Residential</Link>
          <Link to="/commercial" className="banner-button me-3  px-3 py-3">Commercial</Link>
          <Link to="/residential" className="banner-button me-3  px-3 py-3">Residential</Link>
          <Link to="/residential" className="banner-button  px-3 py-3">Residential</Link>
        </div>
      </div>



      {/* ================================================ about us section start ===================================== */}
      <div className="container my-5" ref={sectionRef}>
        <div className="row align-items-center" style={{ overflow: "hidden" }}>
          <div className={`left-column col-md-6 col-sm-12 col-xs-12 d-flex pt-lg-5  justify-content-md-center position-relative ${inView ? 'animate__animated animate__backInRight' : ''}`} >
            <div className="image-box" style={{ width: "400px" }}>
              <div className="image-outer position-relative">
                <figure className="image position-relative"><img src={aboutimg1} />  </figure>
              </div>
            </div>
          </div>
          <div className={`col-lg-6 col-12 pt-md-5 pb-4 pb-lg-0 ${inView ? 'animate__animated animate__fadeInLeft' : ''}`}>
            <p className="text-uppercase fw-bold title pb-2">Who We Are</p>
            <h2 className="fw-bold pb-3 about-header">
              Bringing <span className='title'>Your Ideas</span>
              <br /> and Innovations to Life
            </h2>
            <p className="pb-3 about-header " style={{ fontSize: "17px" }}>
              Our civil and structural team is committed to providing sustainable,
              creative & efficient engineering solutions for our communities.
              The Kashtbhanjan Infra carries a rich legacy of 5+ Decades built on the trust and belief of our customers and stakeholders. The group is one of Mumbai’s leading real estate companies with 250+ Landmarks and is currently developing residential, commercial and township projects spread across approximately 4.1 Million Sq.M.
            </p>


            <div className='d-flex'>
              <Link to="/Residential" className="project-btn position-relative d-inline-block me-3 rounded fw-bold px-3 py-2"
                style={{ overflow: "hidden", zIndex: "1", transition: "color 0.4s ease", color: "#fff" }}>
                <GrProjects className="pe-1" /> Latest Projects
              </Link>
              <Link to="/Contactpage" className="about-btn position-relative d-inline-block fw-bold px-3 rounded py-2 text-black">
                <MdOutlineContactPage className="fs-3 pe-1" /> Contact Us
              </Link>
            </div>
          </div>

        </div>
      </div>
      {/* ================================================ about us section end ===================================== */}
      <div className='spacer'></div>
      <h2 className=" title text-center fs-1 about-header tracking-widest">
        CURRENT PROJECTS</h2>
      <Currentprojectslider></Currentprojectslider>
      <div className='spacer'></div>
      {/* =============================================== Features start ================================================ */}

      <section className='container' ref={featuresLeftRef}>
        <h2 ref={featuresHeadingRef} className={`title text-center fw-bold fs-1 about-header ${featuresHeadingInView ? 'animate__animated animate__pulse animate__delay-1s' : ''}`} >
  FEATURES
</h2>
        <div className="spacer2"></div>
        <div className="row align-items-center">

          <div className={`col-lg-6 col-12 ${leftAnimated ? 'animate__animated animate__fadeInLeft' : ''}`}
          >
            <img src={feature} alt="Apartment" className='rounded'
              style={{ maxWidth: "600px", height: "450px", objectFit: "cover" }} />
          </div>

          <div className={`col-lg-6 col-12 mt-md-4 ${rightAnimated ? 'animate__animated animate__fadeInDown' : ''}`}
            ref={featuresRightRef}  >
            <div className="row">
              <div className="col-6 feature-list text-center pb-2 pb-md-3 position-relative">
                <IoLocationOutline style={{ fontSize: "60px" }} className='feature-icon' />
                <p className='p-3 fwcolor' style={{ fontSize: "14px", color: "#000", fontWeight: "500" }}>
                  Located Off Sarjapur - Chandapura Road
                </p>
              </div>
              <div className="col-6 feature-list text-center pb-2 pb-md-3 position-relative">
                <FaCubes style={{ fontSize: "60px" }} className='feature-icon' />
                <p className='p-3' style={{ fontSize: "14px", color: "#000", fontWeight: "500" }}>
                  Located Off Sarjapur - Chandapura Road
                </p>
              </div>
              <div className="col-6 feature-list text-center pb-2 pb-md-3 position-relative">
                <LiaBedSolid style={{ fontSize: "60px" }} className='feature-icon' />
                <p className='p-3' style={{ fontSize: "14px", color: "#000", fontWeight: "500" }}>
                  Located Off Sarjapur - Chandapura Road
                </p>
              </div>
              <div className="col-6 feature-list text-center pb-2 pb-md-3 position-relative">
                <TbSwimming style={{ fontSize: "60px" }} className='feature-icon' />
                <p className='p-3' style={{ fontSize: "14px", color: "#000", fontWeight: "500" }}>
                  Located Off Sarjapur - Chandapura Road
                </p>
              </div>


            </div>
          </div>
        </div>
      </section>
      {/* =============================================== Features end ================================================ */}
      <div className='spacer'></div>
      {/* =============================================== Blog start ================================================ */}

      <section className="container my-5" ref={sectionRef}>
        <h2 className={`title text-center fs-1 about-header fw-bold mb-5 ${inView ? "animate__animated animate__pulse" : ""}`}>
          OUR BLOG
        </h2>
        <div className={`row ${inView ? "animate__animated animate__fadeInUp" : ""}`}>
          {builderBlogs.slice(0, 6).map((post, index) => (
            <div key={index} className="col-md-4 col-sm-6 mb-4">
              <div
                className="blog-card h-100 p-4 position-relative"
                style={{
                  background: "#fff",
                  borderLeft: "5px solid #f77a0c",
                  borderRadius: "15px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.07)",
                  transition: "all 0.4s ease",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.02)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
              >
                <span className="badge mb-2 text-uppercase fw-semibold"
                  style={{
                    backgroundColor: "#fef2e5",
                    color: "#f77a0c",
                    padding: "4px 10px",
                    fontSize: "11px",
                    borderRadius: "20px",
                    letterSpacing: "1px",
                    display: "inline-block",
                    width: "fit-content",
                  }}>
                  {post.category || "Blog"}
                </span>
                <h5 className="fw-bold mb-3" style={{ color: "#333", minHeight: "60px" }}>
                  {post.title}
                </h5>
                <p className="text-muted small mb-3">{post.description?.slice(0, 100)}...</p>
                <div className="d-flex justify-content-between align-items-center mt-auto pt-2 border-top" style={{ fontSize: "13px" }}>
                  <small className="text-muted">
                    {post.author || "Admin"} • {post.date || "21 Jan, 2023"}
                  </small>
                  <Link to="/blog" style={{ color: "#f77a0c", fontWeight: "600", textDecoration: "none" }} >
                    Read More →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <Link to="/BLOG" className="project-btn position-relative d-inline-block me-3 rounded fw-bold px-3 py-2"
            style={{ overflow: "hidden", zIndex: "1", transition: "color 0.4s ease", color: "#fff" }}>
            VIEW MORE</Link>
        </div>
      </section>





      {/* =============================================== Blog end ================================================ */}
      <div className='spacer'></div>
      {/* ================================================Content image start ============================================*/}
      <div className="container contents-section text-center">
        <h2 ref={headingRef} className={`title text-center fw-bold fs-1 about-header ${headingAnimated ? 'animate__animated animate__pulse animate__delay-1s' : ''}`}>
          CONTENT
        </h2>

        <div className="spacer2"></div>

        <div ref={contentsRef} className={`content-cards d-flex flex-wrap justify-content-center gap-3 ${contentsInView ? "animate__animated animate__fadeInLeft" : ""}`}>
          {contentsData.map((item, index) => (
            <section
              key={item.id}
              className="content-card position-relative"
              custom={index}
              initial="hidden">
              <img src={item.image}
                alt={item.title}
                className="card-image"
                style={{ opacity: "0.85" }} />
              <div className="card-number position-absolute">{item.id}</div>
              <div
                className="card-text position-absolute bottom-0 p-2 text-start"
                style={{ background: "rgba(255, 255, 255, 0.9)" }} >
                <h3 className="fw-bold m-0 fs-6">{item.title}</h3>
                <p className="mb-0" style={{ fontSize: "14px" }}>{item.subtitle}</p>
              </div>
            </section>
          ))}
        </div>
      </div>

      <div className='spacer'></div>
      {/* ==============================================Content image end================================================*/}
      {/* ========================================== Achievemrnts ======================== */}
      <div ref={achievementsRef} className="container" style={{ margin: "auto" }}>
    <h2 ref={achievementHeadingRef} className={`title text-center fw-bold fs-1 about-header ${achievementHeadingInView ? 'animate__animated animate__pulse animate__delay-1s' : ''}`}>
  OUR ACHIEVEMENT
</h2>

        <div className="row achieve my-5">
          {data.slice(0, 3).map((item, index) => (
            <div
              key={index}
              className={`col-lg-3 col-md-6 text-center ${achievementsInView ? 'animate__animated animate__fadeInUp' : ''}`}
              style={{ margin: "auto" }}
            >
              <img src={item.img} alt={item.label} style={{ width: 100, height: 100, transition: "0.5s" }} />
              <h3>{achievementsInView ? <CountUp end={item.value} duration={2} /> : 0}</h3>
              <p>{item.label}</p>
            </div>
          ))}
        </div>

        <div className="row achieve mb-3">
          {data.slice(3, 6).map((item, index) => (
            <div
              key={index}
              className={`col-lg-3 col-md-6 text-center ${achievementsInView ? 'animate__animated animate__fadeInUp' : ''}`}
              style={{ margin: "auto" }}
            >
              <img src={item.img} alt={item.label} style={{ width: 100, height: 100, transition: "0.5s" }} />
              <h3>{achievementsInView ? <CountUp end={item.value} duration={2} /> : 0}</h3>
              <p style={{ fontSize: "14px" }}>{item.label}</p>
            </div>
          ))}
        </div>
      </div>
      {/* =============================================== Achievement end ================================================ */}
      {/* =============================================== Why choose us start ================================================ */}
      <section className="why-choose-section py-5 bg-white">
        <div className="container">
        <h2 ref={whyChooseHeadingRef} className={`title text-center fw-bold fs-1 about-header ${whyChooseHeadingInView ? 'animate__animated animate__pulse animate__delay-1s' : ''}`}>
  Why Choose Us
</h2>
          <div className="row g-4">

            <div className="col-md-4">
              <div className="text-center px-4 py-5 border rounded shadow-sm h-100">
                <FaRocket size={35} className="text-primary mb-3" />
                <h5 className="fw-bold mb-2">Fast Execution</h5>
                <p className="text-muted">Timely project delivery with minimal delays and efficient planning.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="text-center px-4 py-5 border rounded shadow-sm h-100">
                <FaUsers size={35} className="text-success mb-3" />
                <h5 className="fw-bold mb-2">Expert Team</h5>
                <p className="text-muted">Experienced architects, engineers, and support staff you can trust.</p>
              </div>
            </div>

            <div className="col-md-4">
              <div className="text-center px-4 py-5 border rounded shadow-sm h-100">
                <FaMedal size={35} className="text-warning mb-3" />
                <h5 className="fw-bold mb-2">Quality First</h5>
                <p className="text-muted">Use of premium materials and strict quality checks across all stages.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
      {/* =============================================== Why choose us start ================================================ */}
      <div className='spacer'></div>
      <Testimonials></Testimonials>
      <div className='spacer'></div>
      <Footer></Footer>
    </>
  );
};
export default Home;