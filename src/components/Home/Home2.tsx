// components/Home.tsx
import React from 'react';

const Home: React.FC = () => {
  const siteurl = "https://ghconsulting.in";

  return (
    <>
      {/* SEO Meta Tags */}
      <head>
        <title>Home :: GreenHill Consulting LLP</title>
        <meta name="description" content="We provide customized talent acquisition solutions that align with our clients' unique needs. Leveraging our deep industry expertise and global network, we identify and connect top-tier professionals across sectors including financial services, pharmaceuticals, healthcare, industrials, infrastructure, and business advisory." />
        <meta name="keywords" content="Leadership, Talent Acquisition, Consulting" />
        <meta property="og:title" content="Home :: GreenHill Consulting LLP" />
        <meta property="og:url" content="https://ghconsulting.in" />
        <meta property="og:description" content="We provide customized talent acquisition solutions that align with our clients' unique needs. Leveraging our deep industry expertise and global network, we identify and connect top-tier professionals across sectors including financial services, pharmaceuticals, healthcare, industrials, infrastructure, and business advisory." />
        <meta property="og:image" content="https://ghconsulting.in/images/seo/1/1_1.PNG" />
        <meta name="twitter:title" content="Home :: GreenHill Consulting LLP" />
        <meta name="twitter:description" content="We provide customized talent acquisition solutions that align with our clients' unique needs. Leveraging our deep industry expertise and global network, we identify and connect top-tier professionals across sectors including financial services, pharmaceuticals, healthcare, industrials, infrastructure, and business advisory." />
      </head>

      <div className="page-wraper">
        {/* Header */}
        <header className="site-header mo-left header fullwidth">
          <div className="sticky-header main-bar-wraper navbar-expand-lg">
            <div className="main-bar">
              <div className="container-fluid">
                <div className="logo-header mostion logo-dark">
                  <a href={siteurl}><img src={`${siteurl}/images/logo-black.png`} alt="" /></a>
                </div>
                <button className="navbar-toggler collapsed navicon justify-content-end" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                  <span></span>
                  <span></span>
                  <span></span>
                </button>
                <div className="extra-nav nav-guest">
                  <a href={`${siteurl}/login`} className="layout-btn1"><i className="fa fa-user"></i></a>
                  <a href={`${siteurl}/sign-up`} className="site-button"><i className="fa fa-user"></i> Sign Up</a>
                  <a href={`${siteurl}/login`} className="site-button"><i className="fa fa-lock"></i> Login</a>
                </div>
                <div className="header-nav navbar-collapse collapse justify-content-center" id="navbarNavDropdown">
                  <div className="logo-header logo-dark">
                    <a href={siteurl}><img src={`${siteurl}/images/logo-black.png`} alt="" /></a>
                  </div>
                  <ul className="nav navbar-nav">
                    <li className="active"><a href={siteurl}>Home</a></li>
                    <li className=""><a href={`${siteurl}/about-us`}>About Us</a></li>
                    <li className=""><a href={`${siteurl}/closure`}>Closures</a></li>
                    <li className=""><a href={`${siteurl}/jobs`}>Jobs</a></li>
                    <li className=""><a href={`${siteurl}/insight`}>Insights</a></li>
                    <li className=""><a href={`${siteurl}/contact`}>Contact Us</a></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="page-content fullwidth">
          {/* Hero Video Section */}
          <video autoPlay muted loop playsInline style={{ width: '100%' }}>
            <source src={`${siteurl}/images/split.mp4`} type="video/mp4" />
          </video>

          {/* About Section */}
          <div className="section-full p-t80 content-inner-2 bg-grey">
            <div className="container">
              <div className="row">
                <div className="section-head style-1 col-md-6 col-lg-6 m-b20">
                  <h1 className="text-primary m-b10">GreenHill Consulting LLP</h1>
                  <h5 className="m-b5">Your Trusted Partner in Executive Search and Mid-to-Senior Level Talent Acquisition</h5>
                  <p style={{ textAlign: 'justify' }}>
                    We provide customized talent acquisition solutions that align with our clients' unique needs. Leveraging our deep industry expertise and global network, we identify and connect top-tier professionals across sectors including financial services, pharmaceuticals, healthcare, industrials, infrastructure, and business advisory.
                  </p>
                  <a href={`${siteurl}/about-us`} className="btn btn-outline btn-primary btn-with-arrow m-t20">
                    Know More<span><i className="fas fa-chevron-right"></i></span>
                  </a>
                </div>
                <div className="col-md-6 col-lg-6 p-t50">
                  <img src={`${siteurl}/images/porto_dots2.png`} alt="" width="149" height="142" style={{ position: 'absolute', top: '36px', right: '1%' }} />
                  <div className="strong-shadow rounded strong-shadow-top-right">
                    <img src={`${siteurl}/images/about/1_Our-Journey.png`} className="img-fluid border border-width-10 border-color-light rounded box-shadow-3" alt="Goal" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Popular Sectors Section */}
          <div className="section-full job-categories content-inner-2">
            <div className="container-fluid">
              <div className="section-head d-flex head-counter clearfix">
                <div className="me-auto">
                  <h2 className="m-b5">Popular Sectors</h2>
                </div>
                <div className="head-counter-bx">
                  <h2 className="m-b5 "><span className="counter">50</span>+</h2>
                  <h6 className="fw3">Clients</h6>
                </div>
                <div className="head-counter-bx">
                  <h2 className="m-b5 "><span className="counter">9</span>+</h2>
                  <h6 className="fw3">Years</h6>
                </div>
                <div className="head-counter-bx">
                  <h2 className="m-b5 "><span className="counter">250000</span>+</h2>
                  <h6 className="fw3">Candidates' Network</h6>
                </div>
              </div>
              <div className="row sp20">
                {/* Sectors Grid */}
                {[
                  { id: '12', name: 'Advisory', image: '12_icons8-advisor-64.png' },
                  { id: '18', name: 'Asset Management', image: '18_icons8-growing-money-48.png' },
                  { id: '13', name: 'Banking / NBFC', image: '13_icons8-bank-60.png' },
                  { id: '16', name: 'Capital Markets', image: '16_icons8-increase-64.png' },
                  { id: '15', name: 'Corporate Finance / Investment Banking', image: '15_icons8-refund-50.png' },
                  { id: '1', name: 'Healthcare', image: '1_icons8-doctors-folder-50.png' },
                  { id: '2', name: 'Industrial', image: '2_icons8-industrial-48.png' },
                  { id: '5', name: 'Infrastructure', image: '5_icons8-bridge-64.png' },
                  { id: '11', name: 'Market Infrastructure Institution', image: '11_icons8-commodity-50 (1).png' },
                  { id: '3', name: 'Oil, Gas & Metals', image: '3_icons8-oil-platform-50.png' },
                  { id: '7', name: 'Real Estate', image: '7_icons8-real-estate-50.png' },
                  { id: '14', name: 'Wealth Management', image: '14_icons8-money-bag-won-48.png' }
                ].map(sector => (
                  <div key={sector.id} className='col-lg-3 col-md-6 col-sm-6'>
                    <div className='icon-bx-wraper'>
                      <div className='icon-content'>
                        <div className='icon-md text-primary m-b20'>
                          <img src={`${siteurl}/images/sector/${sector.id}/${sector.image}`} alt={sector.name} />
                        </div>
                        <a href={`${siteurl}/jobs/${sector.id}`} className='dez-tilte'>{sector.name}</a>
                        <div className='rotate-icon'>
                          <img src={`${siteurl}/images/sector/${sector.id}/${sector.image}`} alt={sector.name} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Call to Action Section */}
          <div className="section-full content-inner-2 call-to-action overlay-black-middle text-white text-center bg-img-fix" style={{ backgroundImage: 'url(images/background/bg5.jpeg)', paddingBottom: '40px' }}>
            <div className="container-fluid">
              <div className="row">
                <div className="col-lg-12">
                  <h2 className="m-b10">Looking for Your Career Move?</h2>
                  <p className="m-b0">Create your account today and discover a smarter way to enhance your career!</p>
                  <a href={`${siteurl}/sign-up`} className="site-button m-t20 outline outline-2 radius-xl">Create your Account</a>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Jobs Section */}
          <div className="section-full content-inner-2">
            <div className="container">
              <div className="d-flex job-title-bx section-head">
                <div className="me-auto">
                  <h2><a href={`${siteurl}/jobs`}>Recent Jobs</a></h2>
                </div>
              </div>
              <div className="row">
                <div className="col-lg-12">
                  <div className="post-job-bx blog-carousel browse-job owl-carousel owl-btn-center-lr owl-btn-3 owl-theme owl-btn-center-lr owl-btn-1">
                    {/* Jobs List */}
                    {[
                      { id: '569', code: '0569', title: 'Investment Analyst', company: 'Leading Wealth Management Business', qualification: 'CFA, CA', exp: '5 to 8 years', location: 'Mumbai', time: '3 hours ago' },
                      { id: '566', code: '0566', title: 'Audit and Assurance', company: 'A Reputed Tax, Assurance and Advisory Firm', qualification: 'CA', exp: '12 to 20 years', location: 'Mumbai', time: '5 hours ago' },
                      { id: '565', code: '0565', title: 'Wealth Management', company: 'A Leading Wealth Management Business', qualification: 'MBA, CA', exp: '15+ years', location: 'Mumbai', time: '3 days ago' },
                      { id: '564', code: '0564', title: 'Risk & Compliance', company: 'Infrastructure Asset Management Company', qualification: 'CA', exp: '4 to 5 years', location: 'Mumbai', time: '3 days ago' },
                      { id: '563', code: '0563', title: 'Medical Manager', company: 'Advanced Cell & Gene Therapy Company', qualification: 'Medicine, MBBS, MBA', exp: '2 to 4 years', location: 'Mumbai', time: '3 days ago' }
                    ].map(job => (
                      <div key={job.id} className='post-bx'>
                        <div className='d-flex m-b20'>
                          <label className='like-btn'>
                            <input type='checkbox' name='jobchk' id='jobchk' value={job.id} />
                            <span className='checkmark'></span>
                          </label>
                          <div className='job-post-info'>
                            <p className='m-b5 text-default fw6 m-r40 mh48'>
                              <a href={`${siteurl}/job/jo-${job.code.toLowerCase()}-${job.title.toLowerCase().replace(/\s+/g, '-')}`}>
                                JO{job.code} - {job.title}
                              </a>
                            </p>
                            <p className='m-b5 text-default mh48'>{job.company}</p>
                            <ul>
                              <li className='dis-block'><i className='fas fa-graduation-cap'></i> {job.qualification}</li>
                              <li className='dis-block'><i className='fas fa-briefcase'></i> {job.exp}</li>
                              <li><i className='fas fa-map-marker-alt'></i> {job.location}</li>
                            </ul>
                          </div>
                        </div>
                        <div className='d-flex'>
                          <div className='job-time me-auto'>
                            <span><i className='fas fa-clock'></i> {job.time}</span>
                          </div>
                          <div className='salary-bx'><span className='m-l0 new jobs'>New</span></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonials/Closures Section */}
          <div className="section-full content-inner-2 overlay-black-middle text-center bg-img-fix" style={{ backgroundImage: 'url(images/background/bg4.jpg)' }}>
            <div className="container">
              <div className="section-head text-center text-white">
                <h2 className="m-b5"><a href={`${siteurl}/closure`} className='text-white'>Closures</a></h2>
                <p>Review the list of assignments we have successfully completed for our clients.</p>
              </div>
              <div className="blog-carousel-center owl-carousel owl-none">
                {/* Testimonials */}
                {[
                  { position: 'Chief Manager', role: 'Operations', company: 'A Reputed Industrial Products Manufacturing Company', date: 'Oct 2025', location: 'Mumbai' },
                  { position: 'Principal', role: 'Direct Taxation', company: 'A Reputed Tax And Regulatory Consultancy Firm', date: 'Oct 2025', location: 'Mumbai' },
                  { position: 'Senior Manager', role: 'Financial Planning & Analysis', company: 'A Leading Investment Advisory Firm', date: 'Oct 2025', location: 'Mumbai' }
                ].map((testimonial, index) => (
                  <div key={index} className='item'>
                    <div className='icon-wrapper'>
                      <div className='icon-bx-wraper style-1'>
                        <div className='icon-content'>
                          <div className='jobs-profile '>
                            <div className='Profile-inner'>
                              <h4 className='profile-name mh56'>{testimonial.position}</h4>
                              <span className='profile-positions mh56'>{testimonial.role}</span>
                            </div>
                          </div>
                          <div className='Profile-inner-2'>
                            <p className='m-t20 mh56'>{testimonial.company}</p>
                            <p className='m-t10 m-b0'>
                              <i className='fas fa-calendar-alt'></i> {testimonial.date} | <i className='ti-location-pin'></i> {testimonial.location}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Insights Section */}
          <div className="section-full content-inner-2 bg-footer">
            <div className="container">
              <div className="section-head text-black text-center">
                <h2 className="text-uppercase m-b0"><a href={`${siteurl}/insight`}>Latest Insights</a></h2>
                <p>Stay up to date with our latest industry insights and expert opinions. We value your perspective and invite you to share your thoughts and feedback.</p>
              </div>
              <div className="blog-carousel owl-carousel owl-btn-center-lr owl-btn-3 owl-theme owl-btn-center-lr owl-btn-1">
                {/* Insights */}
                {[
                  { id: '17', title: 'Crafting A BFSI Career in "Digital India?" Here\'s What You Should Know', image: '17_Article_4138.png', date: '24-Apr-2025', views: '430', sectors: 'Advisory', description: 'The BFSI sector is seeing a significant increase in demand for qualified workers. If you want to build a career in this industry, here are some...' },
                  { id: '16', title: 'You\'re Not Prepared For These 5 Interview Trends Of 2023!', image: '16_Article_5217.png', date: '24-Apr-2025', views: '448', sectors: 'Advisory', description: 'Interview trends keep changing, and it\'s essential to stay up-to-date with the latest interview trends of 2023 if you want to stay competit...' },
                  { id: '15', title: '"Bank employees are in high demand": What does this mean for your career?', image: '15_Article_1266.png', date: '24-Apr-2025', views: '429', sectors: 'Advisory', description: 'The BFSI industry seeks potential workers with the relevant skills, talents, and experiences to keep up with the exponential growth. Find out w...' }
                ].map(insight => (
                  <div key={insight.id} className='item'>
                    <div className='blog-post blog-grid blog-style-1 border-1 radius-sm'>
                      <div className='dez-post-media dez-img-effect radius-sm'> 
                        <a href={`${siteurl}/insight/${insight.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '')}`} title={insight.title}>
                          <img src={`${siteurl}/images/insight/${insight.id}/${insight.image}`} alt={insight.title} />
                        </a>
                      </div>
                      <div className='dez-info bg-white'>
                        <div className='dez-post-meta'>
                          <ul>
                            <li className='post-date'><i className='fa fa-calendar'></i>{insight.date}</li>
                            <li className='post-comment'><i className='far fa-eye'></i>{insight.views}</li>
                            <li className='post-comment'><i className='far fa-folder'></i>{insight.sectors}</li>
                          </ul>
                        </div>
                        <div className='dez-post-title'>
                          <h6 className='post-title'>
                            <a href={`${siteurl}/insight/${insight.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '')}`} title={insight.title}>
                              {insight.title}
                            </a>
                          </h6>
                        </div>
                        <div className='dez-post-text'>
                          <p>{insight.description}</p>
                        </div>
                        <div className='dez-post-readmore blog-share m-b10'> 
                          <a href={`${siteurl}/insight/${insight.title.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]+/g, '')}`} title='READ MORE' className='site-button-link'>
                            <span className='fw6'>READ MORE</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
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
                      <img className="logo m-b15" src={`${siteurl}/images/logo-white.png`} width="180" alt="" />
                    </div>
                    <p className="text-justify m-b20">At Greenhill Consulting, we help you build executive teams that drive your organization forward. Let us start a conversation about how we can support your growth and long-term success. Stay connected with us, and let us achieve exceptional results together.</p>
                  </div>
                </div>
                <div className="col-lg-2 col-md-2 col-sm-6">
                  <div className="widget border-0">
                    <div className="acod-head">
                      <a data-bs-toggle="collapse" href="#CompanyInfo" aria-expanded="true">
                        <h5 className="text-white">Company </h5>
                      </a>
                    </div>
                    <div id="CompanyInfo" className="acod-body collapse show">
                      <ul className="list-2 w10 list-line">
                        <li><a href={siteurl}>Home</a></li>
                        <li><a href={`${siteurl}/about-us`}>About Us</a></li>
                        <li><a href={`${siteurl}/closure`}>Closures</a></li>
                        <li><a href={`${siteurl}/jobs`}>Jobs</a></li>
                        <li><a href={`${siteurl}/insight`}>Insights</a></li>
                        <li><a href={`${siteurl}/contact`}>Contact Us</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-lg-2 col-md-2 col-sm-6">
                  <div className="widget border-0">
                    <div className="acod-head">
                      <a data-bs-toggle="collapse" href="#TopCategories" aria-expanded="true">
                        <h5 className="text-white">Top Sectors</h5>
                      </a>
                    </div>
                    <div id="TopCategories" className="acod-body collapse show">
                      <ul className="list-2 w10 list-line">
                        <li><a href={`${siteurl}/jobs/14`}>Wealth Management</a></li>
                        <li><a href={`${siteurl}/jobs/7`}>Real Estate</a></li>
                        <li><a href={`${siteurl}/jobs/5`}>Infrastructure</a></li>
                        <li><a href={`${siteurl}/jobs/2`}>Industrial</a></li>
                        <li><a href={`${siteurl}/jobs/1`}>Healthcare</a></li>
                        <li><a href={`${siteurl}/jobs/16`}>Capital Markets</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-lg-2 col-md-2 col-sm-6">
                  <div className="widget border-0">
                    <div className="acod-head">
                      <a data-bs-toggle="collapse" href="#InformationalLink" aria-expanded="true">
                        <h5 className="text-white">Information</h5>
                      </a>
                    </div>
                    <div id="InformationalLink" className="acod-body collapse show">
                      <ul className="list-2 w10 list-line">
                        <li><a href={`${siteurl}/privacy-policy`}>Privacy Policy</a></li>
                        <li><a href={`${siteurl}/terms-condition`}>Terms & Conditions</a></li>
                        <li><a href={`${siteurl}/disclaimer`}>Disclaimer</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="col-lg-3 col-md-3 col-sm-6">
                  <div className="widget border-0">
                    <div className="acod-head">
                      <a data-bs-toggle="collapse" href="#ContactInformation" aria-expanded="true">
                        <h5 className="text-white">Contact Information</h5>
                      </a>
                    </div>
                    <div id="ContactInformation" className="acod-body collapse show">
                      <ul className="list-2 w10 list-line">
                        <li> Zenia, 4th Floor, Hiranandani Estate, Thane - 400607</li>
                        <li> <a href="mailto:connect@ghconsulting.in">connect@ghconsulting.in</a></li>
                      </ul>
                    </div>
                  </div>
                  <div className="widget">
                    <ul className="list-inline m-0">
                      <li><a target="_blank" href="https://www.facebook.com/greenhill.consulting.llp.in/" className="site-button facebook circle "><i className="fab fa-facebook-f"></i></a></li>
                      <li><a target="_blank" href="https://in.linkedin.com/company/greenhill-consulting-llp" className="site-button linkedin circle "><i className="fab fa-linkedin-in"></i></a></li>
                      <li><a target="_blank" href="https://www.instagram.com/greenhill.consulting.llp/" className="site-button instagram circle "><i className="fab fa-instagram"></i></a></li>
                      <li><a target="_blank" href="https://www.youtube.com/@GreenhillConsultingLLP/about" className="site-button twitter circle "><i className="fab fa-youtube"></i></a></li>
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
                  <span> © 2023 - 2025 <a href={siteurl}>GreenHill Consulting LLP</a>. All Rights Reserved.</span>
                </div>
                <div className="col-lg-6 text-right">
                  <span> Developed By - <a href="https//www.satvatechnology.co.in" target="_blank"> Satva Technology</a>. </span>
                </div>
              </div>
            </div>
          </div>
        </footer>
        
        <button className="scroltop fa fa-arrow-up"></button>
      </div>
    </>
  );
};

export default Home;