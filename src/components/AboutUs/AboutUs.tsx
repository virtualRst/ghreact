import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../Layout';
import { asset } from '../../data/mockData';

const AboutUs: React.FC = () => {
  return (
    <Layout active="/about-us">
      {/* Banner Section */}
      <div
        className="dez-bnr-inr overlay-black-middle"
        style={{ backgroundImage: `url(${asset('/images/seo/2/2_painted-solid-concrete-wall-text.jpg')})` }}
      >
        <div className="container">
          <div className="dez-bnr-inr-entry">
            <h1 className="text-white">About Us</h1>
            <div className="breadcrumb-row">
              <ul className="list-inline">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>About Us</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="section-full content-inner-2">
        <div className="container">
          <div className="row">
            <div className="section-head style-1 col-md-12 col-lg-6">
              <h1 className="p-t20">About Us</h1>
              <h5 className="text-primary">We create unique experiences</h5>
              <p style={{ textAlign: 'justify' }}>
                At Greenhill Consulting, we do more than fill positions—we connect business owners with leaders who align with their culture
                and drive meaningful, measurable results. Our deep industry expertise enables us to deliver talent that transforms
                opportunities into success stories—fully aligned with your strategic objectives.
              </p>
              <p style={{ textAlign: 'justify' }}>
                With a global network and sharp market insight, we identify visionary leaders who bring both technical expertise and strategic
                foresight. Whether we are strengthening C-suites or building high-performing leadership teams, we deliver talent to accelerate
                growth, ignite innovation, and ensure long-term success.
              </p>
            </div>
            <div className="col-md-6 col-lg-6 p-t50">
              <img
                src={asset('/images/porto_dots2.png')}
                alt=""
                width="149"
                height="142"
                style={{ position: 'absolute', top: '36px', right: '1%' }}
              />
              <div className="strong-shadow rounded strong-shadow-top-right">
                <img
                  src={asset('/images/about/2_9.PNG')}
                  className="img-fluid border border-width-10 border-color-light rounded box-shadow-3"
                  alt="About"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Three Column Section */}
      <div className="section-full content-inner-2 bg-grey">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-md-4 col-sm-12 m-b30">
              <div className="text-primary">
                <img src={asset('/images/about/3_Executive-Search.png')} style={{ width: '100%' }} alt="Partner" />
              </div>
              <div className="icon-bx-wraper p-a20 bg-white radius-sm border-1 border-grey">
                <div className="icon-content">
                  <h5 className="dlab-tilte text-center text-uppercase m-b15 text-primary">Partner You Can Trust</h5>
                  <p>
                    Be it succession planning or building a professional management team for the first time, our consulting expertise empowers
                    organizations to navigate the evolving business landscape and stay ahead of the competition.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 col-sm-12 m-b30">
              <div className="text-primary">
                <img src={asset('/images/about/4_Talent-Acquisition.png')} style={{ width: '100%' }} alt="Expertise" />
              </div>
              <div className="icon-bx-wraper p-a20 bg-white radius-sm border-1 border-grey">
                <div className="icon-content">
                  <h5 className="dlab-tilte text-center text-uppercase m-b15 text-primary">Our Expertise</h5>
                  <p>Financial Services, Pharmaceuticals & Healthcare, Industrials & Infrastructure, and Advisory Services.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-4 col-sm-12 m-b30">
              <div className="text-primary">
                <img src={asset('/images/about/5_why_us_1.jpg')} style={{ width: '100%' }} alt="Why Us" />
              </div>
              <div className="icon-bx-wraper p-a20 bg-white radius-sm border-1 border-grey">
                <div className="icon-content">
                  <h5 className="dlab-tilte text-center text-uppercase m-b15 text-primary">Why Choose Us?</h5>
                  <p>Industry Expertise, Tailored Approach, Global Reach, and Integrity. We adhere to the highest standards of transparency.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div
        className="section-full content-inner-2 call-to-action overlay-black-middle text-white text-center bg-img-fix"
        style={{ backgroundImage: `url(${asset('/images/background/bg5.jpeg')})`, paddingBottom: '40px' }}
      >
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12">
              <h2 className="m-b10">Looking for Your Career Move?</h2>
              <p className="m-b0">Create your account today and discover a smarter way to enhance your career!</p>
              <Link to="/sign-up" className="site-button m-t20 outline outline-2 radius-xl">
                Create your Account
              </Link>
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
          <div className="review-testimonial owl-carousel owl-btn-center-lr owl-btn-3 owl-theme owl-btn-center-lr owl-btn-1 owl-dots-none">
            {[
              { id: 1, name: 'John Smith', position: 'Director', image: '1_profile.png', bio: 'John is a co-founder with extensive experience in business operations and strategic leadership.' },
              { id: 2, name: 'Sarah Johnson', position: 'Director', image: '2_profile.png', bio: 'Sarah is a co-founder leading business development and strategic initiatives.' },
              { id: 3, name: 'Michael Brown', position: 'Team Lead', image: '3_profile.png', bio: 'Michael specializes in talent acquisition for analytical roles.' },
              { id: 4, name: 'Emily Davis', position: 'Team Lead', image: '4_profile.png', bio: 'Emily specializes in talent acquisition for relationship management roles.' },
              { id: 5, name: 'Robert Wilson', position: 'Team Lead', image: '5_profile.png', bio: 'Robert leads talent acquisition across pharmaceuticals and healthcare.' },
              { id: 6, name: 'Jessica Martinez', position: 'Client Relations', image: '6_profile.png', bio: 'Jessica leads Client Relations and Business Development.' },
              { id: 7, name: 'David Lee', position: 'Knowledge Management', image: '7_profile.png', bio: 'David plays a pivotal role in knowledge management.' },
            ].map((member) => (
              <div key={member.id} className="item">
                <div className="testimonial-wrapper border-1 border-grey">
                  <div className="testimonial-inner">
                    <div className="testimonial-pic style-1">
                      <div className="testimonial-pic-circle"></div>
                      <div className="profile-pic">
                        <img src={asset(`/images/displayteam/${member.id}/${member.image}`)} alt={member.name} />
                      </div>
                    </div>
                    <div className="profile-info m-t20">
                      <h5 className="profile-name">{member.name}</h5>
                      <p className="m-b0">{member.position}</p>
                      <a
                        href="https://linkedin.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-sm profile-link text-white"
                        style={{ background: '#313256 !important' }}
                      >
                        <i className="fab fa-linkedin-in"></i> LinkedIn
                      </a>
                    </div>
                    <p style={{ textAlign: 'justify' }}>{member.bio}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AboutUs;
