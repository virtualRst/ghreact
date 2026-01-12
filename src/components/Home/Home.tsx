// components/Home.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../Layout';
import { useSiteContentContext } from '../../lib/siteContentContext';

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const Home: React.FC = () => {
  const { data, asset } = useSiteContentContext();
  const { aboutInfo, hero, popularSectors, jobs, closures, insights } = data;
  const { stats } = aboutInfo;

  return (
    <Layout active="/">
      {/* Hero Video Section */}
      <video autoPlay muted loop playsInline style={{ width: '100%' }}>
        <source src={asset(hero.video)} type="video/mp4" />
      </video>

      {/* About Section */}
      <div className="section-full p-t80 content-inner-2 bg-grey">
        <div className="container">
          <div className="row">
            <div className="section-head style-1 col-md-6 col-lg-6 m-b20">
              <h1 className="text-primary m-b10">{aboutInfo.title}</h1>
              <h5 className="m-b5">{aboutInfo.subtitle}</h5>
              <p style={{ textAlign: 'justify' }}>{aboutInfo.description}</p>
              <Link to="/about-us" className="btn btn-outline btn-primary btn-with-arrow m-t20">
                Know More
                <span>
                  <i className="fas fa-chevron-right"></i>
                </span>
              </Link>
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
                  src={asset(aboutInfo.image)}
                  className="img-fluid border border-width-10 border-color-light rounded box-shadow-3"
                  alt="Goal"
                />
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
              <h2 className="m-b5 ">
                <span className="counter">{stats.clients}</span>+
              </h2>
              <h6 className="fw3">Clients</h6>
            </div>
            <div className="head-counter-bx">
              <h2 className="m-b5 ">
                <span className="counter">{stats.years}</span>+
              </h2>
              <h6 className="fw3">Years</h6>
            </div>
            <div className="head-counter-bx">
              <h2 className="m-b5 ">
                <span className="counter">{stats.candidates}</span>+
              </h2>
              <h6 className="fw3">Candidates&apos; Network</h6>
            </div>
          </div>
          <div className="row sp20">
            {popularSectors.map((sector) => (
              <div key={sector.id} className="col-lg-3 col-md-6 col-sm-6">
                <div className="icon-bx-wraper">
                  <div className="icon-content">
                    <div className="icon-md text-primary m-b20">
                      <img src={asset(`/images/sector/${sector.id}/${sector.icon}`)} alt={sector.name} />
                    </div>
                    <a href={asset(`/jobs/${sector.id}`)} className="dez-tilte">
                      {sector.name}
                    </a>
                    <div className="rotate-icon">
                      <img src={asset(`/images/sector/${sector.id}/${sector.icon}`)} alt={sector.name} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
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

      {/* Recent Jobs Section */}
      <div className="section-full content-inner-2">
        <div className="container">
          <div className="d-flex job-title-bx section-head">
            <div className="me-auto">
              <h2>
                <Link to="/jobs">Recent Jobs</Link>
              </h2>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-12">
              <div className="post-job-bx blog-carousel browse-job owl-carousel owl-btn-center-lr owl-btn-3 owl-theme owl-btn-center-lr owl-btn-1">
                {jobs.map((job) => (
                  <div key={job.id} className="post-bx">
                    <div className="d-flex m-b20">
                      <label className="like-btn">
                        <input type="checkbox" name="jobchk" id={`jobchk-${job.id}`} value={job.id} />
                        <span className="checkmark"></span>
                      </label>
                      <div className="job-post-info">
                        <p className="m-b5 text-default fw6 m-r40 mh48">
                          <a href={asset(`/job/jo-${job.code.toLowerCase()}-${slugify(job.title)}`)}>
                            JO{job.code} - {job.title}
                          </a>
                        </p>
                        <p className="m-b5 text-default mh48">{job.company}</p>
                        <ul>
                          <li className="dis-block">
                            <i className="fas fa-graduation-cap"></i> {job.qualification}
                          </li>
                          <li className="dis-block">
                            <i className="fas fa-briefcase"></i> {job.experience}
                          </li>
                          <li>
                            <i className="fas fa-map-marker-alt"></i> {job.location}
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="d-flex">
                      <div className="job-time me-auto">
                        <span>
                          <i className="fas fa-clock"></i> {job.postedAgo}
                        </span>
                      </div>
                      {job.new && (
                        <div className="salary-bx">
                          <span className="m-l0 new jobs">New</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials/Closures Section */}
      <div
        className="section-full content-inner-2 overlay-black-middle text-center bg-img-fix"
        style={{ backgroundImage: `url(${asset('/images/background/bg4.jpg')})` }}
      >
        <div className="container">
          <div className="section-head text-center text-white">
            <h2 className="m-b5">
              <a href={asset('/closure')} className="text-white">
                Closures
              </a>
            </h2>
            <p>Review the list of assignments we have successfully completed for our clients.</p>
          </div>
          <div className="blog-carousel-center owl-carousel owl-none">
            {closures.map((closure) => (
              <div key={closure.id} className="item">
                <div className="icon-wrapper">
                  <div className="icon-bx-wraper style-1">
                    <div className="icon-content">
                      <div className="jobs-profile ">
                        <div className="Profile-inner">
                          <h4 className="profile-name mh56">{closure.position}</h4>
                          <span className="profile-positions mh56">{closure.role}</span>
                        </div>
                      </div>
                      <div className="Profile-inner-2">
                        <p className="m-t20 mh56">{closure.company}</p>
                        <p className="m-t10 m-b0">
                          <i className="fas fa-calendar-alt"></i> {closure.date} | <i className="ti-location-pin"></i>{' '}
                          {closure.location}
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
            <h2 className="text-uppercase m-b0">
              <a href={asset('/insight')}>Latest Insights</a>
            </h2>
            <p>
              Stay up to date with our latest industry insights and expert opinions. We value your perspective and invite you to share your
              thoughts and feedback.
            </p>
          </div>
          <div className="blog-carousel owl-carousel owl-btn-center-lr owl-btn-3 owl-theme owl-btn-center-lr owl-btn-1">
            {insights.map((insight) => {
              const slug = slugify(insight.title);
              return (
                <div key={insight.id} className="item">
                  <div className="blog-post blog-grid blog-style-1 border-1 radius-sm">
                    <div className="dez-post-media dez-img-effect radius-sm">
                      <a href={asset(`/insight/${slug}`)} title={insight.title}>
                        <img src={asset(`/images/insight/${insight.id}/${insight.image}`)} alt={insight.title} />
                      </a>
                    </div>
                    <div className="dez-info bg-white">
                      <div className="dez-post-meta">
                        <ul>
                          <li className="post-date">
                            <i className="fa fa-calendar"></i>
                            {insight.date}
                          </li>
                          <li className="post-comment">
                            <i className="far fa-eye"></i>
                            {insight.views}
                          </li>
                          <li className="post-comment">
                            <i className="far fa-folder"></i>
                            {insight.sectors.join(', ')}
                          </li>
                        </ul>
                      </div>
                      <div className="dez-post-title">
                        <h6 className="post-title">
                          <a href={asset(`/insight/${slug}`)} title={insight.title}>
                            {insight.title}
                          </a>
                        </h6>
                      </div>
                      <div className="dez-post-text">
                        <p>{insight.description}</p>
                      </div>
                      <div className="dez-post-readmore blog-share m-b10">
                        <a href={asset(`/insight/${slug}`)} title="READ MORE" className="site-button-link">
                          <span className="fw6">READ MORE</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;