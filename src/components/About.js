import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import aboutimg1 from '../images/about1.webp';
import Header from './Header';
import { Link } from "react-router-dom";
import profileimg1 from '../images/profile.jpg'
import 'animate.css';
import { useInView } from 'react-intersection-observer';
import { ImQuotesLeft } from "react-icons/im";
import { GrProjects } from "react-icons/gr";
import aboutbanner from '../images/aboutbanner.webp';
import { useEffect, useState } from 'react';
import Footer from './Footer';
import best1 from '../images/best1.png';
import best2 from '../images/best2.png';
import best3 from '../images/best3.png';
import best5 from '../images/best5.png';



const teamMembers = [
    {
        image: profileimg1,
        name: "Mr. Taken Mario",
        role: "Director",
        quote: "Innovation distinguishes between a leader and a follower."
    },
    {
        image: profileimg1,
        name: "Mr. Taken Mario",
        role: "Director",
        quote: "Success is best when it's shared."
    },
    {
        image: profileimg1,
        name: "Mr. Taken Mario",
        role: "Director",
        quote: "Great things in business are never done by one person."
    },
];
const Best = [
    {
        image: best1,
        name: "intelligent  design"
    },
    {
        image: best2,
        name: "quality assurance"
    },
    {
        image: best3,
        name: "professional approach"

    },
    {
        image: best5,
        name: "lifetime durability"
    },

];
const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
        {
            breakpoint: 768,
            settings: {
                slidesToShow: 1,
            },
        },
    ],
};

function About() {
    const [isSticky, setSticky] = useState(true);

    const handleScroll = () => {
        if (window.scrollY > 300) {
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
    const { ref: sectionRef, inView } = useInView({
        triggerOnce: true,
        threshold: 0.2,
    });

    return (
        <>
            <div className="about-main-header">
                <Header />
                <div className={isSticky
                    ? 'about-main-header row align-items-center pt-3'
                    : 'about-main-header-fixed row align-items-center pt-3'
                }>

                </div>
            </div>

            <div className="banner-container position-relative">
                <img src={aboutbanner} alt="Banner" style={{ width: '100%', height: '400px', objectFit: 'cover' }} />

                <div className="banner-text"
                    style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', color: '#fff', zIndex: 9 }}>
                    <h1 className="fw-bold text-uppercase font">About Us</h1>
                    <p>Our journey, vision & values</p>
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item ">
                            <Link to="/home" style={{ color: "#fff" }}>HOME</Link>
                        </li>
                        <li className="breadcrumb-item active " aria-current="about" >
                            <Link className='fwcolor'>ABOUT US</Link>
                        </li>
                    </ol>
                </div>
            </div>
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
                        <p className="pb-3 about-header " style={{ fontSize: "18px" }}>
                            Our civil and structural team is committed to providing sustainable,
                            creative & efficient engineering solutions for our communities.
                            The Kashtbhanjan Infra carries a rich legacy of 5+ Decades built on the trust and belief of our customers and stakeholders. The group is one of Mumbai’s leading real estate companies with 250+ Landmarks and is currently developing residential, commercial and township projects spread across approximately 4.1 Million Sq.M.
                        </p>

                        <div className='d-flex'>
                            <Link to="/Residential" className="project-btn d-md-block position-relative d-inline-block me-3 fw-bold px-3 py-2"
                                style={{ overflow: "hidden", zIndex: "1", transition: "color 0.4s ease", color: "#fff" }}>
                                <GrProjects className="pe-1" /> Latest Projects
                            </Link>
                            <Link to="/Contactpage" className="d-md-block about-btn position-relative d-inline-block fw-bold px-3 py-2 text-black">
                                <GrProjects className="pe-1" /> Contact Us
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <div className='spacer'></div>
            <div className="container">
                <div className="row best-idea-container animate__animated animate__fadeInUp animate__delay-2s">
                    {Best.map((idea, index) => (
                        <div className="col-12 col-md-6 col-lg-3 d-flex justify-content-center mb-4" key={index}>
                            <div className="best-idea-box px-5 text-center">
                                <img src={idea.image} alt={idea.name} className='mb-3 img-fluid' />
                                <p className='fw-bold text-uppercase' style={{ fontSize: "14px" }}>{idea.name}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className='spacer'></div>
            <section>
                <h2 className="title text-center fs-1 about-header">OUR TEAM</h2>
                <div className='spacer2'></div>
                <div className=" animate__animated animate__fadeInUp animate__delay-2s" style={{ overflow: "hidden" }} >
                    <Slider {...settings}>
                        {teamMembers.map((member, index) => (
                            <div className="d-flex justify-content-center">
                                <div
                                    className="team-card text-center position-relative rounded"
                                    style={{
                                        width: "300px",
                                        paddingTop: "90px",
                                        transition: "transform 0.3s ease",
                                        boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                                        background: "rgba(240, 198, 161, 0.1)",
                                    }}>
                                    <div className="image-wrapper position-absolute mb-2"
                                        style={{
                                            left: "50%",
                                            top: "10px",
                                            transform: "translateX(-50%)",
                                        }}>
                                        <img
                                            src={member.image}
                                            alt={member.name}
                                            className="profile-pic rounded-circle"
                                            style={{
                                                height: "100px",
                                                width: "100px",
                                                objectFit: "cover",
                                                boxShadow: "0 4px 10px rgba(0, 0, 0, 0.2)",
                                                border: "5px solid white",
                                            }}  />
                                    </div>
                                    <div className="py-4 px-3">
                                        <h5 className="fw-bold">{member.name}</h5>
                                        <p className="text-muted mb-1">{member.role}</p>
                                        <div className="team-bio">
                                            <p className="bio-text">
                                                “{member.quote || "Leadership is unlocking people’s potential to become better."}”
                                            </p>
                                            <Link
                                                to="/leadership"
                                                className="read-more"
                                                style={{
                                                    color: "rgba(247, 122, 12, 1)",
                                                    fontWeight: "bold",
                                                    fontSize: "14px",
                                                }}
                                            >
                                                Read More →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div >
            </section >
            <div className='spacer'></div>
            <section >
                <div className="container">
                    <h2 className="title text-center fs-1 about-header">OUR VALUES</h2>
                    <div className='spacer2'></div>
                    <div className="row ">
                        <div className="col-6 ">
                            <h3 className='fw-bold'>Our Vision</h3>
                            <p>To be the leading innovator, transforming industries with cutting-edge solutions that improve lives.</p>
                        </div>
                        <div className="col-6 ">
                            <h3 className='fw-bold'>Our Mission</h3>
                            <p>To consistently deliver exceptional value and achieve excellence in every project we undertake.</p>
                        </div>
                    </div>
                    <div className='spacer2'></div>
                    <div className="d-flex flex-wrap text-center gap-4 justify-content-between">
                        <div className="col-md-3 col-sm-6 stat-box rounded-3 py-4" style={{ flex: "1", background: "#eeeff1ff", transition: "0.5s", boxShadow: "0 3px 10px rgba(0,0,0,0.03)" }}>
                            <h3>92%</h3>
                            <p className='mb-0 text-secondary'>Happy Clients</p>
                        </div>
                        <div className="col-md-3 col-sm-6 stat-box rounded-3 py-4" style={{ flex: "1", background: "#eeeff1ff", transition: "0.5s", boxShadow: "0 3px 10px rgba(0,0,0,0.03)" }}>
                            <h3>24</h3>
                            <p className='mb-0 text-secondary'>Year of Experience</p>
                        </div>
                        <div className="col-md-3 col-sm-6 stat-box rounded-3 py-4" style={{ flex: "1", background: "#eeeff1ff", transition: "0.5s", boxShadow: "0 3px 10px rgba(0,0,0,0.03)" }}>
                            <h3>14.2k+</h3>
                            <p className='mb-0 text-secondary'>Completed Project</p>
                        </div>
                        <div className="col-md-3 col-sm-6 stat-box rounded-3 py-4" style={{ flex: "1", background: "#eeeff1ff", transition: "0.5s", boxShadow: "0 3px 10px rgba(0,0,0,0.03)" }}>
                            <h3>12+</h3>
                            <p className='mb-0 text-secondary'>Awards Won</p>
                        </div>
                    </div>
                </div>
                <div className='spacer'></div>
            </section>
            <section className="company-timeline my-5 py-5">
                <div className="container">
                    <h2 className="text-center fw-bold mb-5">Our Journey</h2>
                    <div className="timeline">

                        <div className="timeline-item left">
                            <div className="content">
                                <h4>1965</h4>
                                <p>Company was founded with a vision to shape the future of infrastructure.</p>
                            </div>
                        </div>

                        <div className="timeline-item right">
                            <div className="content">
                                <h4>1980</h4>
                                <p>Completed our first large-scale commercial project.</p>
                            </div>
                        </div>

                        <div className="timeline-item left">
                            <div className="content">
                                <h4>2000</h4>
                                <p>Expanded operations across India with over 100 projects.</p>
                            </div>
                        </div>

                        <div className="timeline-item right">
                            <div className="content">
                                <h4>2015</h4>
                                <p>Received national recognition for design excellence in civil engineering.</p>
                            </div>
                        </div>

                        <div className="timeline-item left">
                            <div className="content">
                                <h4>2025</h4>
                                <p>Crossed 250+ landmark projects and continue building for a better tomorrow.</p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
            <Footer></Footer>
        </>
    );
}
const testimonials = [
    {
        name: "Mr. Udayarkar Rangarajan & Ms. Nanditha Gopal",
        text: "“We went in completely convinced that it could not possibly look anything like the renders on the website, as with most builders. We were pleasantly surprised and completely blown away by the project from the moment we walked in. The attention to detail, thoughtfulness in design, is impeccable and truly stunning. The photos do not do them justice. ” ",
        icon: <ImQuotesLeft />,
        title: "Resident at Pelican Grove"

    },
    {
        name: "Mr. Udayarkar Rangarajan & Ms. Nanditha Gopal",
        text: "“We went in completely convinced that it could not possibly look anything like the renders on the website, as with most builders. We were pleasantly surprised and completely blown away by the project from the moment we walked in. The attention to detail, thoughtfulness in design, is impeccable and truly stunning. The photos do not do them justice. ”",
        icon: <ImQuotesLeft />,
        title: "Resident at Pelican Grove"
    },
    {
        name: "Mr. Udayarkar Rangarajan & Ms. Nanditha Gopal",
        text: "B“We went in completely convinced that it could not possibly look anything like the renders on the website, as with most builders. We were pleasantly surprised and completely blown away by the project from the moment we walked in. The attention to detail, thoughtfulness in design, is impeccable and truly stunning. The photos do not do them justice. ”",
        icon: <ImQuotesLeft />,
        title: "Resident at Pelican Grove"
    },
];

export function Testimonials() {
    const settings = {
        slidesToShow: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        infinite: true,
        speed: 700,
        cssEase: "ease-out",
    };

    return (
        <>
            <div className="testimonial-section  text-center" style={{ overflow: "hidden", }}>
                <Slider {...settings}>
                    {testimonials.map((t, index) => (
                        <div key={index}>
                            <h2>{t.icon}</h2>
                            <h2 className="py-3" >Testimonials</h2>
                            <p className='pb-3' style={{ maxWidth: "700px", margin: "auto" }}>{t.text}</p>
                            <h4 >{t.name}</h4>
                            <h6>{t.title}</h6>

                        </div>
                    ))}
                </Slider>

            </div>
        </>
    );
}
export default About;
