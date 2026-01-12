import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '../Layout';
import { useSiteContentContext } from '../../lib/siteContentContext';

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const Insights: React.FC = () => {
  const { data, asset } = useSiteContentContext();
  const { insights: insightsData, sectorOptions } = data;
  return (
    <Layout active="/insights">
      {/* Banner Section */}
      <div
        className="dez-bnr-inr overlay-black-middle"
        style={{ backgroundImage: `url(${asset('/images/seo/6/6_painted-solid-concrete-wall-text.jpg')})` }}
      >
        <div className="container">
          <div className="dez-bnr-inr-entry">
            <h1 className="text-white">Insights</h1>
            <div className="breadcrumb-row">
              <ul className="list-inline">
                <li><Link to="/">Home</Link></li>
                <li>Insights</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Insights Content */}
      <div className="content-inner-2">
        <div className="container">
          <div className="section-head text-center">
            <h2 className="m-b5">Insights</h2>
            <h5 className="fw4">Stay informed with our industry insights and expert analysis. Your perspective matters—join the conversation and share your thoughts.</h5>
          </div>
          <div className="row">
            {/* Main Content */}
            <div className="col-xl-9 col-lg-9 col-md-9 m-b10">
              <div className="row">
                {insightsData.map((insight) => {
                  const slug = slugify(insight.title);
                  return (
                    <div key={insight.id} className="post card-container col-lg-6 col-md-6 col-sm-6">
                      <div className="blog-post blog-grid blog-style-1 border-1 m-b15 radius-sm border-grey">
                        <div className="dez-post-media dez-img-effect radius-sm">
                          <a href={asset(`/insight/${slug}`)} title={insight.title}>
                            <img src={asset(`/images/insight/${insight.id}/${insight.image}`)} alt={insight.title} />
                          </a>
                        </div>
                        <div className="dez-info">
                          <div className="dez-post-meta">
                            <ul>
                              <li className="post-date"><i className="fa fa-calendar"></i>{insight.date}</li>
                              <li className="post-comment"><i className="far fa-eye"></i>{insight.views}</li>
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
                            <a href={asset(`/insight/${slug}`)} title="READ MORE" rel="bookmark" className="site-button-link">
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

            {/* Sidebar */}
            <div className="col-xl-3 col-lg-3 col-md-3 sticky-top">
              <aside className="side-bar">
                {/* Categories Widget */}
                <div className="widget widget_archive sidebar-filter">
                  <h6 className="title text-white">Categories</h6>
                  <ul>
                    {sectorOptions.map((category) => (
                      <li key={category.id}>
                        <a href={asset(`/insights/${category.id}`)}>
                          <i className="fa fa-angle-right"></i> {category.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recent Posts Widget */}
                <div className="widget recent-posts-entry sidebar-filter">
                  <h6 className="title text-white">Recent Posts</h6>
                  <div className="widget-post-bx m-t20">
                    {insightsData.slice(0, 5).map((insight) => {
                      const slug = slugify(insight.title);
                      return (
                        <div key={insight.id} className="widget-post clearfix">
                          <div className="dez-post-media">
                            <img src={asset(`/images/insight/${insight.id}/${insight.image}`)} width="200" height="143" alt={insight.title} />
                          </div>
                          <div className="dez-post-info">
                            <div className="dez-post-header">
                              <h6 className="post-title">
                                <a href={asset(`/insight/${slug}`)}>
                                  {insight.title}
                                </a>
                              </h6>
                            </div>
                            <div className="dez-post-meta">
                              <ul>
                                <li className="post-date"><i className="fa fa-calendar"></i>{insight.date}</li>
                                <li className="post-comment">
                                  <a href={asset(`/insight/${slug}`)}>
                                    <i className="far fa-eye"></i>{insight.views}
                                  </a>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Insights;
