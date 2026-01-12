import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../Layout';
import { useSiteContentContext } from '../../lib/siteContentContext';

const Contact: React.FC = () => {
  const { data, asset } = useSiteContentContext();
  const { contactInfo } = data;

  const [formData, setFormData] = useState<{
    txtname: string;
    txtemail: string;
    txtphone: string;
    txtfile: File | null;
    txtmessage: string;
    captcha_input_fmcontact: string;
  }>({
    txtname: '',
    txtemail: '',
    txtphone: '',
    txtfile: null,
    txtmessage: '',
    captcha_input_fmcontact: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData(prev => ({
        ...prev,
        txtfile: e.target.files![0]
      }));
    }
  };

  const refreshCaptcha = () => {
    // Placeholder for CAPTCHA refresh logic
    console.log('CAPTCHA refresh requested');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Placeholder for form submission logic
    console.log('Form submitted:', formData);
  };

  return (
    <Layout active="/contact">
      {/* Banner Section */}
      <div
        className="dez-bnr-inr overlay-black-middle"
        style={{ backgroundImage: `url(${asset('/images/seo/5/5_painted-solid-concrete-wall-text.jpg')})` }}
      >
        <div className="container">
          <div className="dez-bnr-inr-entry">
            <h1 className="text-white">Contact Us</h1>
            <div className="breadcrumb-row">
              <ul className="list-inline">
                <li><Link to="/">Home</Link></li>
                <li>Contact Us</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Content */}
      <div className="content-inner-2 bg-footer">
        <div className="container-fluid">
          <div className="row">
            {/* Quick Contact Section */}
            <div className="col-lg-6 col-md-6">
              <div className="p-a30 bg-white border-1 border-grey m-b30 contact-area radius-sm">
                <h4 className="m-b20">Quick Contact</h4>
                <p>We would love to hear from you. Please write to us and we will get back to you soon.</p>
                <ul className="no-margin">
                  <li className="icon-bx-wraper left m-b30">
                    <div className="icon-bx-xs border-1">
                      <a href="#" className="icon-cell">
                        <i className="ti-location-pin"></i>
                      </a>
                    </div>
                    <div className="icon-content">
                      <h6 className="text-uppercase m-tb0 dez-tilte">Address:</h6>
                      <p>{contactInfo.address}</p>
                    </div>
                  </li>
                  <li className="icon-bx-wraper left m-b30">
                    <div className="icon-bx-xs border-1">
                      <a href="mailto:connect@ghconsulting.in" className="icon-cell">
                        <i className="ti-email"></i>
                      </a>
                    </div>
                    <div className="icon-content">
                      <h6 className="text-uppercase m-tb0 dez-tilte">Email:</h6>
                      <p><a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a></p>
                    </div>
                  </li>
                </ul>
                <div className="m-t20">
                  <h4 className="m-b20">Follow us</h4>
                  <ul className="dez-social-icon dez-social-icon-lg">
                    <li><a target="_blank" rel="noopener noreferrer" href={contactInfo.socials.facebook} className="fab fa-facebook-f bg-primary"></a></li>
                    <li><a target="_blank" rel="noopener noreferrer" href={contactInfo.socials.youtube} className="fab fa-youtube bg-primary"></a></li>
                    <li><a target="_blank" rel="noopener noreferrer" href={contactInfo.socials.linkedin} className="fab fa-linkedin-in bg-primary"></a></li>
                    <li><a target="_blank" rel="noopener noreferrer" href={contactInfo.socials.instagram} className="fab fa-instagram bg-primary"></a></li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact Form Section */}
            <div className="col-lg-6 col-md-6">
              <div className="p-a30 border-1 border-grey radius-sm bg-gray">
                <h4 className="m-b20">Write to us</h4>
                <div className="dzFormMsg"></div>
                <form id="fmcontact" method="post" onSubmit={handleSubmit} encType="multipart/form-data">
                  <div className="row">
                    <div className="col-lg-12">
                      <input type="hidden" id="form_id" name="form_id" value="fmcontact" />
                      <div className="form-group">
                        <input
                          name="txtname"
                          id="txtname"
                          type="text"
                          required
                          className="form-control"
                          placeholder="Your Name"
                          value={formData.txtname}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="form-group">
                        <input
                          name="txtemail"
                          id="txtemail"
                          type="email"
                          className="form-control"
                          required
                          placeholder="Your Email Address"
                          value={formData.txtemail}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="form-group">
                        <input
                          name="txtphone"
                          id="txtphone"
                          type="text"
                          className="form-control"
                          placeholder="Your Contact No."
                          required
                          value={formData.txtphone}
                          onChange={handleInputChange}
                        />
                      </div>
                      <div className="form-group">
                        <label htmlFor="txtfile">Attach File (Docx, pdf)</label>
                        <input
                          name="txtfile"
                          id="txtfile"
                          type="file"
                          className="form-control"
                          required
                          placeholder="Document"
                          accept=".pdf,.doc,.docx"
                          onChange={handleFileChange}
                        />
                      </div>
                      <div className="form-group">
                        <textarea
                          name="txtmessage"
                          id="txtmessage"
                          rows={4}
                          className="form-control"
                          required
                          placeholder="Your Message..."
                          value={formData.txtmessage}
                          onChange={handleInputChange}
                        ></textarea>
                      </div>
                      <div className="form-group">
                        <label htmlFor="captcha_input_fmcontact">
                          <span className="text-danger">*</span>Enter CAPTCHA
                        </label>
                        <div className="d-flex align-items-center">
                          <input
                            id="captcha_input_fmcontact"
                            name="captcha_input_fmcontact"
                            className="form-control me-2"
                            required
                            placeholder="Enter CAPTCHA"
                            type="text"
                            value={formData.captcha_input_fmcontact}
                            onChange={handleInputChange}
                          />
                          <img
                            src={asset('/lib/generate_captcha.php?form=fmcontact')}
                            alt="CAPTCHA"
                            id="captcha-img-fmcontact"
                            style={{ height: '40px' }}
                          />
                          <button
                            type="button"
                            className="btn btn-sm btn-secondary ms-2"
                            onClick={refreshCaptcha}
                          >
                            ↻
                          </button>
                        </div>
                        <input type="hidden" name="btnSubmit1" value="fmcontact" />
                      </div>
                      <button
                        name="btnSubmit1"
                        id="btnSubmit1"
                        type="submit"
                        className="site-button"
                      >
                        <span>Submit</span>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contact;
