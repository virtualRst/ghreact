import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../Layout';
import { asset, closures as closuresData, sectorOptions } from '../../data/mockData';

const Closures: React.FC = () => {
  const [selectedSectors, setSelectedSectors] = useState<string[]>([]);

  const handleSectorChange = (sectorId: string) => {
    setSelectedSectors(prev =>
      prev.includes(sectorId)
        ? prev.filter(id => id !== sectorId)
        : [...prev, sectorId]
    );
  };

  const filteredClosures =
    selectedSectors.length === 0
      ? closuresData
      : closuresData.filter((c) => selectedSectors.includes(c.sectorId));

  return (
    <Layout active="/closures">
      {/* Banner Section */}
      <div
        className="dez-bnr-inr overlay-black-middle"
        style={{ backgroundImage: `url(${asset('/images/seo/3/3_painted-solid-concrete-wall-text.jpg')})` }}
      >
        <div className="container">
          <div className="dez-bnr-inr-entry">
            <h1 className="text-white">Closures</h1>
            <div className="breadcrumb-row">
              <ul className="list-inline">
                <li><Link to="/">Home</Link></li>
                <li>Closures</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Closures Content */}
      <div className="content-inner-2 bg-footer">
        <div className="container-fluid">
          <div className="section-head text-center">
            <h2 className="m-b5">Closures</h2>
            <h5 className="fw4">Review the list of assignments we have successfully completed for our clients.</h5>
          </div>
          <div className="row">
            {/* Sidebar Filter */}
            <div className="col-xl-3 col-lg-3 col-md-3 sticky-top">
              <aside id="accordion1" className="sticky-top sidebar-filter">
                <h6 className="title text-white">Categories</h6>
                <div className="panel">
                  <div id="sector" className="acod-body collapse show">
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
              </aside>
            </div>

            {/* Closures Grid */}
            <div className="col-xl-9 col-lg-9 col-md-9 m-b10">
              <div className="row job-bx-wrapper post-closure-bx">
                {filteredClosures.map((closure) => (
                  <div key={closure.id} className="col-lg-4 col-md-4">
                    <div className="icon-wrapper m-b20">
                      <div className="icon-bx-wraper style-1">
                        <div className="icon-content">
                          <div className="jobs-profile">
                            <div className="Profile-inner">
                              <h4 className="profile-name mh56">{closure.position}</h4>
                              <span className="profile-positions mh56">{closure.role}</span>
                            </div>
                          </div>
                          <div className="Profile-inner-2">
                            <p className="m-tb10 mh56">{closure.company}</p>
                            <p className="m-t10 m-b0">
                              <i className="fas fa-calendar-alt"></i> {closure.date} | <i className="ti-location-pin"></i> {closure.location}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                {filteredClosures.length === 0 && (
                  <div className="col-12 text-center">
                    <p>No closures found for the selected sectors.</p>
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

export default Closures;
