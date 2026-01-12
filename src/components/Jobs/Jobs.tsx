import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../Layout';
import { useSiteContentContext } from '../../lib/siteContentContext';

const Jobs: React.FC = () => {
  const { data, asset } = useSiteContentContext();
  const { jobs, sectorOptions, locationOptions } = data;
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);

  const handleSectorChange = (sectorId: string) => {
    setSelectedSectors(prev =>
      prev.includes(sectorId)
        ? prev.filter(id => id !== sectorId)
        : [...prev, sectorId]
    );
  };

  const handleLocationChange = (locationId: string) => {
    setSelectedLocations(prev =>
      prev.includes(locationId)
        ? prev.filter(id => id !== locationId)
        : [...prev, locationId]
    );
  };

  const handleResetFilters = () => {
    setSelectedSectors([]);
    setSelectedLocations([]);
  };

  const filteredJobs = jobs.filter((job) => {
    const sectorOk = selectedSectors.length === 0 || selectedSectors.includes(job.sectorId);
    const locationOk = selectedLocations.length === 0 || selectedLocations.includes(job.location);
    return sectorOk && locationOk;
  });

  return (
    <Layout active="/jobs">
      {/* Banner Section */}
      <div
        className="dez-bnr-inr overlay-black-middle"
        style={{ backgroundImage: `url(${asset('/images/seo/4/4_painted-solid-concrete-wall-text.jpg')})` }}
      >
        <div className="container">
          <div className="dez-bnr-inr-entry">
            <h1 className="text-white">Jobs</h1>
            <div className="breadcrumb-row">
              <ul className="list-inline">
                <li><Link to="/">Home</Link></li>
                <li>Jobs</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Jobs Content */}
      <div className="content-inner-2 browse-job">
        <div className="container-fluid">
          <div className="section-head text-center">
            <h2 className="m-b5">Jobs</h2>
            <h5 className="fw4">Browse through a list of roles and let us know about the areas you would like to explore.</h5>
          </div>
          <div className="row">
            {/* Sidebar Filter */}
            <div className="col-xl-3 col-lg-4 col-md-5 m-b30">
              <aside id="accordion1" className="sticky-top sidebar-filter">
                <h6 className="title text-white">
                  <i className="fa fa-sliders m-r5"></i> Refined By{' '}
                  <a onClick={handleResetFilters} className="font-12 float-end text-white" style={{ cursor: 'pointer' }}>
                    Reset All
                  </a>
                </h6>

                {/* Sector Filter */}
                <div className="panel">
                  <div className="acod-head">
                    <h6 className="acod-title">
                      <a data-bs-toggle="collapse" href="#sector" className="collapsed">
                        Sector
                      </a>
                    </h6>
                  </div>
                  <div id="sector" className="acod-body collapse">
                    <div className="acod-content">
                      {sectorOptions.map((sector) => (
                        <div key={sector.id} className="form-check">
                          <input
                            className="form-check-input filter-option"
                            id={`function-sector-${sector.id}`}
                            type="checkbox"
                            name="sector[]"
                            value={sector.id}
                            checked={selectedSectors.includes(sector.id)}
                            onChange={() => handleSectorChange(sector.id)}
                          />
                          <label className="form-check-label" htmlFor={`function-sector-${sector.id}`}>
                            {sector.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Functional Area Placeholder */}
                <div className="panel">
                  <div className="acod-head">
                    <h6 className="acod-title">
                      <a data-bs-toggle="collapse" href="#tag1" className="collapsed">
                        Functional Area
                      </a>
                    </h6>
                  </div>
                  <div id="tag1" className="acod-body collapse">
                    <div className="acod-content">
                      <p className="text-muted">Select a sector to see functional areas</p>
                    </div>
                  </div>
                </div>

                {/* Location Filter */}
                <div className="panel">
                  <div className="acod-head">
                    <h6 className="acod-title">
                      <a data-bs-toggle="collapse" href="#location" className="collapsed">
                        Location
                      </a>
                    </h6>
                  </div>
                  <div id="location" className="acod-body collapse">
                    <div className="acod-content">
                      {locationOptions.map((loc) => (
                        <div key={loc} className="form-check">
                          <input
                            className="form-check-input filter-option"
                            id={`function-location-${loc}`}
                            type="checkbox"
                            name="location[]"
                            value={loc}
                            checked={selectedLocations.includes(loc)}
                            onChange={() => handleLocationChange(loc)}
                          />
                          <label className="form-check-label" htmlFor={`function-location-${loc}`}>
                            {loc}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>

            {/* Jobs Grid */}
            <div className="col-xl-9 col-lg-8 col-md-7">
              <div className="row post-job-bx">
                {filteredJobs.map((job) => (
                  <li key={job.id} className="col-lg-4 col-md-12">
                    <a href={asset(`/job/jo-${job.code || job.id}`)} title={job.title}>
                      <div className="post-bx">
                        <div className="m-b10">
                          <label className="like-btn">
                            <input type="checkbox" name="jobchk" value={job.id} />
                            <span className="checkmark"></span>
                          </label>
                          <div className="job-post-info">
                            <p className="m-b5 text-default fw6 m-r40 mh48">JO{job.code || job.id} - {job.title}</p>
                            <p className="m-b5 text-default mh48">{job.company}</p>
                            <ul>
                              <li className="dis-block"><i className="fas fa-graduation-cap m-r5"></i>{job.qualification}</li>
                              <li className="dis-block"><i className="fas fa-briefcase m-r5"></i>{job.experience}</li>
                              <li><i className="fas fa-map-marker-alt m-r5"></i>{job.location}</li>
                            </ul>
                          </div>
                        </div>
                        <div className="d-flex">
                          <div className="job-time me-auto">
                            <span><i className="fas fa-clock"></i> {job.postedAgo}</span>
                          </div>
                          {job.new && <div className="salary-bx jobs"><span className="m-l0 new jobs">New</span></div>}
                        </div>
                      </div>
                    </a>
                  </li>
                ))}
                {filteredJobs.length === 0 && (
                  <div className="col-12 text-center">
                    <p>No jobs found for the selected filters.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Jobs;
