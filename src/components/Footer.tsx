import React from 'react';
import { Link } from 'react-router-dom';
import {
  asset,
  contactInfo,
  footerAboutText,
  footerCopy,
  footerInfoLinks,
  footerTopSectors,
  navLinks,
  popularSectors,
} from '../data/mockData';

const Footer: React.FC = () => {
  const topSectors = popularSectors.filter((s) => footerTopSectors.includes(s.id));

  return (
    <footer className="site-footer">
      <div className="footer-top fullwidth">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-3 col-md-3 col-sm-12">
              <div className="widget">
                <div className="logo-white">
                  <img className="logo m-b15" src={asset('/images/logo-white.png')} width="180" alt="GreenHill logo" />
                </div>
                <p className="text-justify m-b20">{footerAboutText}</p>
              </div>
            </div>
            <div className="col-lg-2 col-md-2 col-sm-6">
              <div className="widget border-0">
                <div className="acod-head">
                  <h5 className="text-white">Company</h5>
                </div>
                <div className="acod-body collapse show">
                  <ul className="list-2 w10 list-line">
                    {navLinks.map((link) => (
                      <li key={link.to}>
                        <Link to={link.to}>{link.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-md-2 col-sm-6">
              <div className="widget border-0">
                <div className="acod-head">
                  <h5 className="text-white">Top Sectors</h5>
                </div>
                <div className="acod-body collapse show">
                  <ul className="list-2 w10 list-line">
                    {topSectors.map((sector) => (
                      <li key={sector.id}>
                        <Link to="/jobs">{sector.name}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-2 col-md-2 col-sm-6">
              <div className="widget border-0">
                <div className="acod-head">
                  <h5 className="text-white">Information</h5>
                </div>
                <div className="acod-body collapse show">
                  <ul className="list-2 w10 list-line">
                    {footerInfoLinks.map((info) => (
                      <li key={info.to}>
                        <Link to={info.to}>{info.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-3 col-sm-6">
              <div className="widget border-0">
                <div className="acod-head">
                  <h5 className="text-white">Contact Information</h5>
                </div>
                <div className="acod-body collapse show">
                  <ul className="list-2 w10 list-line">
                    <li>{contactInfo.address}</li>
                    <li>
                      <a href={`tel:${contactInfo.phonePrimary}`}>{contactInfo.phonePrimary}</a>
                    </li>
                    <li>
                      <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="widget">
                <ul className="list-inline m-0">
                  <li>
                    <a target="_blank" rel="noreferrer" href={contactInfo.socials.facebook} className="site-button facebook circle ">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                  </li>
                  <li>
                    <a target="_blank" rel="noreferrer" href={contactInfo.socials.linkedin} className="site-button linkedin circle ">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                  </li>
                  <li>
                    <a target="_blank" rel="noreferrer" href={contactInfo.socials.instagram} className="site-button instagram circle ">
                      <i className="fab fa-instagram"></i>
                    </a>
                  </li>
                  <li>
                    <a target="_blank" rel="noreferrer" href={contactInfo.socials.youtube} className="site-button twitter circle ">
                      <i className="fab fa-youtube"></i>
                    </a>
                  </li>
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
              <span>{footerCopy}</span>
            </div>
            <div className="col-lg-6 text-right">
              <span>
                Developed By -{' '}
                <a href="https//www.satvatechnology.co.in" target="_blank" rel="noreferrer">
                  Satva Technology
                </a>
                .
              </span>
            </div>
          </div>
        </div>
      </div>
      <button className="scroltop fa fa-arrow-up"></button>
    </footer>
  );
};

export default Footer;
