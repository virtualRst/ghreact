import React from 'react';

const AboutUs: React.FC = () => {
  const teamMembers = [
    {
      name: "Minal Ghadge",
      role: "Director",
      linkedin: "https://www.linkedin.com/in/minal-ghadge/",
      image: "https://ghconsulting.in/images/displayteam/2/2_MG - Final.png",
      description: "Minal is a co-founder of Greenhill Consulting LLP and leads business operations across the firm's service lines. She brings a sharp strategic focus and leverages Greenhill's extensive network and resources to connect clients with the right leadership talent. Before founding Greenhill, Minal built a successful career in technical writing, working with several leading technology companies. She is also a published author, having co-authored Microsoft Office for Beginners early in her career."
    },
    {
      name: "Shrikant Bahadkar",
      role: "Director",
      linkedin: "www.linkedin.com/in/shrikant-bahadkar-0414621",
      image: "https://ghconsulting.in/images/displayteam/1/1_shrinkant.png",
      description: "Shrikant is a co-founder of Greenhill Consulting LLP and leads the firm's business development and strategic initiatives. A former private equity investor and infrastructure financier, he brings a strong foundation in business leadership to his role. His core expertise lies in Leadership Potential Assessment and Executive Search, helping organizations identify and secure top-tier talent. Shrikant is passionate about teaching and mentoring, and has delivered full-credit courses at leading management institutes."
    },
    {
      name: "Rajeshwari Bhosle",
      role: "Team Lead",
      linkedin: "https://www.linkedin.com/in/rajeshwari-bhosle-442725156/",
      image: "https://ghconsulting.in/images/displayteam/3/3_RB3.png",
      description: "Rajeshwari specializes in talent acquisition for analytical roles including fund management, investment banking, project finance, and structured finance. With over a decade of experience in the banking industry, she brings deep domain expertise and a refined understanding of the financial services talent landscape. She holds a degree in science with a specialization in mathematics, supporting her analytical and detail-oriented approach to executive search."
    },
    {
      name: "Priyanka Jadhav",
      role: "Team Lead",
      linkedin: "https://www.linkedin.com/in/priyanka-jadhav-184a8377/",
      image: "https://ghconsulting.in/images/displayteam/4/4_PJ - Final.png",
      description: "Priyanka specializes in talent acquisition for relationship management, sales and business development roles across the financial services sector, including banking, NBFCs, wealth management, mutual funds, and insurance. She brings broad-based experience in recruitment across BFSI, as well as in taxation, audit, and media. She holds a commerce degree with a specialization in mathematics and a postgraduate qualification in Human Resource Management."
    },
    {
      name: "Tulika Prasad",
      role: "Team Lead",
      linkedin: "https://www.linkedin.com/in/tulika-prasad-44041817/",
      image: "https://ghconsulting.in/images/displayteam/5/5_TP.jpeg",
      description: "Tulika leads talent acquisition across the pharmaceuticals, healthcare, industrials, and infrastructure verticals at the firm. With over a decade of experience in corporate HR and talent acquisition, she brings deep expertise in end-to-end recruitment, stakeholder engagement, and aligning talent with business goals. She holds a degree in arts with a specialization in economics, a post-graduation in Human Resource Management, and a certification in HR Business Partnering."
    },
    {
      name: "Kruti Kampani Chauhan",
      role: "Client Relations",
      linkedin: "https://www.linkedin.com/in/kruti-kampani-chauhann-b5424b2b/",
      image: "https://ghconsulting.in/images/displayteam/6/6_KC - Final.png",
      description: "Kruti leads Client Relations and Business Development at Greenhill Consulting. She brings a diverse professional background, with prior experience in operations at a leading securities trading firm and a corporate event management company. A strong ideator, Kruti brings fresh perspectives to client engagement and strategic growth. She plays a key role in strengthening the firm's network, helping maintain meaningful connections with both clients and candidates."
    },
    {
      name: "Kavita Parmar",
      role: "Knowledge Management",
      linkedin: "https://www.linkedin.com/in/kavita-parmar-54a39923/",
      image: "https://ghconsulting.in/images/displayteam/7/7_Kavita Parmar - 4.png",
      description: "Kavita plays a pivotal role in knowledge management at Greenhill Consulting. With a methodical and research-driven approach, she ensures the firm's network remains up-to-date, well-organized, and readily accessible to the talent acquisition team. She holds a Master's degree in Chemical Engineering and brings a strong academic and analytical perspective to her work. Prior to joining the firm, Kavita pursued a career in academia, serving as an Assistant Professor teaching chemistry to engineering students."
    }
  ];

  return (
    <div className="page-wraper">
      {/* Header */}
      <header className="site-header mo-left header fullwidth">
        <div className="sticky-header main-bar-wraper navbar-expand-lg">
          <div className="main-bar">
            <div className="container-fluid">
              <div className="logo-header mostion logo-dark">
                <a href="https://ghconsulting.in/">
                  <img src="https://ghconsulting.in/images/logo-black.png" alt="Greenhill Consulting" />
                </a>
              </div>
              <button className="navbar-toggler collapsed navicon justify-content-end" type="button">
                <span></span>
                <span></span>
                <span></span>
              </button>
              <div className="extra-nav nav-guest">
                <a href='https://ghconsulting.in/login' className="layout-btn1">
                  <i className="fa fa-user"></i>
                </a>
                <a href="https://ghconsulting.in/sign-up" className="site-button">
                  <i className="fa fa-user"></i> Sign Up
                </a>
                <a href="https://ghconsulting.in/login" className="site-button">
                  <i className="fa fa-lock"></i> Login
                </a>
              </div>
              <div className="header-nav navbar-collapse collapse justify-content-center">
                <div className="logo-header logo-dark">
                  <a href="https://ghconsulting.in/">
                    <img src="https://ghconsulting.in/images/logo-black.png" alt="Greenhill Consulting" />
                  </a>
                </div>
                <ul className="nav navbar-nav">
                  <li><a href="https://ghconsulting.in/">Home</a></li>
                  <li className="active"><a href="https://ghconsulting.in/about-us">About Us</a></li>
                  <li><a href="https://ghconsulting.in/closure">Closures</a></li>
                  <li><a href="https://ghconsulting.in/jobs">Jobs</a></li>
                  <li><a href="https://ghconsulting.in/insight">Insights</a></li>
                  <li><a href="https://ghconsulting.in/contact">Contact Us</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="page-content">
        {/* Hero Banner */}
        <div 
          className="dez-bnr-inr overlay-black-middle" 
          style={{backgroundImage: 'url(https://ghconsulting.in/images/seo/2/2_painted-solid-concrete-wall-text.jpg)'}}
        >
          <div className="container">
            <div className="dez-bnr-inr-entry">
              <h1 className="text-white">About Us</h1>
              <div className="breadcrumb-row">
                <ul className="list-inline">
                  <li><a href="https://ghconsulting.in/">Home</a></li>
                  <li>About Us</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="content-block">
          {/* About Section */}
          <div className="section-full content-inner-2">
            <div className="container">
              <div className="row">
                <div className="section-head style-1 col-md-12 col-lg-6">
                  <h1 className="p-t20">About Us</h1>
                  <h5 className="text-primary">We create unique experiences</h5>
                  <p style={{textAlign: 'justify'}}>
                    At Greenhill Consulting, we do more than fill positions—we connect business owners with leaders who align with their culture and drive meaningful, measurable results. Our deep industry expertise enables us to deliver talent that transforms opportunities into success stories—fully aligned with your strategic objectives.
                  </p>
                  <p style={{textAlign: 'justify'}}>
                    With a global network and sharp market insight, we identify visionary leaders who bring both technical expertise and strategic foresight. Whether we are strengthening C-suites or building high-performing leadership teams, we deliver talent to accelerate growth, ignite innovation, and ensure long-term success.
                  </p>
                </div>
                <div id='aboutimg' className="col-md-6 col-lg-6 p-t50">
                  <img 
                    src="https://ghconsulting.in/images/porto_dots2.png" 
                    alt="" 
                    width="149" 
                    height="142" 
                    style={{position: 'absolute', top: '36px', right: '1%'}} 
                  />
                  <div className="strong-shadow rounded strong-shadow-top-right">
                    <img 
                      src="https://ghconsulting.in/images/about/2_9.PNG" 
                      className="img-fluid border border-width-10 border-color-light rounded box-shadow-3" 
                      alt="Goal" 
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Services Section */}
          <div className="section-full content-inner-2 bg-grey">
            <div className="container">
              <div className="row">
                <div className="col-lg-4 col-md-4 col-sm-12 m-b30">
                  <div className="text-primary">
                    <img src="https://ghconsulting.in/images/about/3_Executive-Search.png" style={{width: '100%'}} alt="Executive Search" />
                  </div>
                  <div className="icon-bx-wraper p-a20 bg-white radius-sm border-1 border-grey">
                    <div className="icon-content">
                      <h5 className="dlab-tilte text-center text-uppercase m-b15 text-primary">Partner You Can Trust</h5>
                      <p>
                        Be it is succession planning or building a professional management team for the first time, our consulting expertise empowers organizations to navigate the evolving business landscape and stay ahead of the competition.
                        We take pride in identifying executives who possess the leadership, experience, and vision to excel in complex and competitive environments. Whether you are enhancing your C-suite or building a high-performing team at any level, our customized approach ensures that we find the right fit to drive your business ahead.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-4 col-md-4 col-sm-12 m-b30">
                  <div className="text-primary">
                    <img src="https://ghconsulting.in/images/about/4_Talent-Acquisition.png" style={{width: '100%'}} alt="Talent Acquisition" />
                  </div>
                  <div className="icon-bx-wraper p-a20 bg-white radius-sm border-1 border-grey">
                    <div className="icon-content">
                      <h5 className="dlab-tilte text-center text-uppercase m-b15 text-primary">Our Expertise</h5>
                      <p>
                        <strong>Financial Services:</strong> Competitive and regulated businesses across corporate banking, NBFCs, investment banking, and asset management.
                        <br/><br/>
                        <strong>Pharmaceuticals & Healthcare:</strong> Identify leaders who excel in innovation, compliance, and patient care.
                        <br/><br/>
                        <strong>Industrials & Infrastructure:</strong> Scout for technical experts and leaders to manage complex projects and multiple stakeholders.
                        <br/><br/>
                        <strong>Advisory Services:</strong> Deep expertise in consulting, operations, and market strategy.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-4 col-md-4 col-sm-12 m-b30">
                  <div className="text-primary">
                    <img src="https://ghconsulting.in/images/about/5_why_us_1.jpg" style={{width: '100%'}} alt="Why Choose Us" />
                  </div>
                  <div className="icon-bx-wraper p-a20 bg-white radius-sm border-1 border-grey">
                    <div className="icon-content">
                      <h5 className="dlab-tilte text-center text-uppercase m-b15 text-primary">Why Choose Us?</h5>
                      <p>
                        <strong>Industry Expertise:</strong> Identify the right talent for your specific needs, backed by deep sector knowledge.
                        <br/><br/>
                        <strong>Tailored Approach:</strong> Understand your organization's culture and leadership requirements.
                        <br/><br/>
                        <strong>Global Reach:</strong> Leverage a wide network of professionals to connect with you with top talent, wherever your business operates.
                        <br/><br/>
                        <strong>Integrity:</strong> Adhere to the highest standards of transparency and discretion to ensure a trusted and seamless experience.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div 
            className="section-full content-inner-2 call-to-action overlay-black-dark text-white text-center bg-img-fix"
            style={{
              backgroundImage: 'url(https://ghconsulting.in/images/background/bg5.jpeg)',
              paddingBottom: '40px'
            }}
          >
            <div className="container">
              <div className="row">
                <div className="col-lg-12">
                  <h2 className="m-b10">Looking for Your Career Move?</h2>
                  <p className="m-b0">Create your account today and discover a smarter way to enhance your career!</p>
                  <a href="https://ghconsulting.in/sign-up" className="site-button m-t20 outline outline-2 radius-xl">
                    Create your Account
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Team Section */}
          <div className="section-full content-inner-2 bg-footer">
            <div className="container">
              <div className="section-head style-1 text-center">
                <h2>Meet Our Team</h2>
                <p className="dz-text-2">
                  Our team is composed of talented individuals from diverse backgrounds, each bringing unique skills and perspectives.
                </p>
              </div>
              <div className="review-testimonial owl-carousel owl-btn-center-lr owl-btn-3 owl-theme owl-btn-center-lr owl-btn-1 owl-dots-none owl-loaded owl-drag">
                {teamMembers.map((member, index) => (
                  <div key={index} className='item'>
                    <div className='testimonial-wrapper border-1 border-grey'>
                      <div className='testimonial-inner'>
                        <div className='testimonial-pic style-1'>
                          <div className='testimonial-pic-circle'></div>
                          <div className='profile-pic'>
                            <img src={member.image} alt={member.name} />
                          </div>
                        </div>
                        <div className='profile-info m-t20'>
                          <h5 className='profile-name'>{member.name}</h5>
                          <p className='m-b0'>{member.role}</p>
                          <a 
                            href={member.linkedin} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="btn btn-sm profile-link text-white" 
                            style={{background: '#313256 !important'}}
                          >
                            <i className="fab fa-linkedin-in"></i> Linkedin
                          </a>
                        </div>
                        <p style={{textAlign: 'justify'}}>{member.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-top fullwidth">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-3 col-md-3 col-sm-12">
                <div className="widget">
                  <div className="logo-white">
                    <img className="logo m-b15" src="https://ghconsulting.in/images/logo-white.png" width="180" alt="Greenhill Consulting" />
                  </div>
                  <p className="text-justify m-b20">
                    At Greenhill Consulting, we help you build executive teams that drive your organization forward. Let us start a conversation about how we can support your growth and long-term success. Stay connected with us, and let us achieve exceptional results together.
                  </p>
                </div>
              </div>
              <div className="col-lg-2 col-md-2 col-sm-6">
                <div className="widget border-0">
                  <h5 className="text-white">Company</h5>
                  <ul className="list-2 w10 list-line">
                    <li><a href="https://ghconsulting.in/">Home</a></li>
                    <li><a href="https://ghconsulting.in/about-us">About Us</a></li>
                    <li><a href="https://ghconsulting.in/closure">Closures</a></li>
                    <li><a href="https://ghconsulting.in/jobs">Jobs</a></li>
                    <li><a href="https://ghconsulting.in/insight">Insights</a></li>
                    <li><a href="https://ghconsulting.in/contact">Contact Us</a></li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-2 col-md-2 col-sm-6">
                <div className="widget border-0">
                  <h5 className="text-white">Top Sectors</h5>
                  <ul className="list-2 w10 list-line">
                    <li><a href='https://ghconsulting.in/jobs/14'>Wealth Management</a></li>
                    <li><a href='https://ghconsulting.in/jobs/7'>Real Estate</a></li>
                    <li><a href='https://ghconsulting.in/jobs/5'>Infrastructure</a></li>
                    <li><a href='https://ghconsulting.in/jobs/2'>Industrial</a></li>
                    <li><a href='https://ghconsulting.in/jobs/1'>Healthcare</a></li>
                    <li><a href='https://ghconsulting.in/jobs/16'>Capital Markets</a></li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-2 col-md-2 col-sm-6">
                <div className="widget border-0">
                  <h5 className="text-white">Information</h5>
                  <ul className="list-2 w10 list-line">
                    <li><a href="https://ghconsulting.in/privacy-policy">Privacy Policy</a></li>
                    <li><a href="https://ghconsulting.in/terms-condition">Terms & Conditions</a></li>
                    <li><a href="https://ghconsulting.in/disclaimer">Disclaimer</a></li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-3 col-sm-6">
                <div className="widget border-0">
                  <h5 className="text-white">Contact Information</h5>
                  <ul className="list-2 w10 list-line">
                    <li>Zenia, 4th Floor, Hiranandani Estate, Thane - 400607</li>
                    <li><a href="mailto:connect@ghconsulting.in">connect@ghconsulting.in</a></li>
                  </ul>
                </div>
                <div className="widget">
                  <ul className="list-inline m-0">
                    <li><a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/greenhill.consulting.llp.in/" className="site-button facebook circle"><i className="fab fa-facebook-f"></i></a></li>
                    <li><a target="_blank" rel="noopener noreferrer" href="https://in.linkedin.com/company/greenhill-consulting-llp" className="site-button linkedin circle"><i className="fab fa-linkedin-in"></i></a></li>
                    <li><a target="_blank" rel="noopener noreferrer" href="https://www.instagram.com/greenhill.consulting.llp/" className="site-button instagram circle"><i className="fab fa-instagram"></i></a></li>
                    <li><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@GreenhillConsultingLLP/about" className="site-button twitter circle"><i className="fab fa-youtube"></i></a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom fullwidth">
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-6">
                <span>© 2023 - 2025 <a href="https://ghconsulting.in">GreenHill Consulting LLP</a>. All Rights Reserved.</span>
              </div>
              <div className="col-lg-6 text-right">
                <span>Developed By - <a href="https://www.satvatechnology.co.in" target="_blank" rel="noopener noreferrer">Satva Technology</a>.</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <button className="scroltop fa fa-arrow-up"></button>
    </div>
  );
};

export default AboutUs;