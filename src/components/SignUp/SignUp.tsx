import React, { useMemo, useState } from 'react';
import Layout from '../Layout';
import { Link } from 'react-router-dom';
import { useSiteContentContext } from '../../lib/siteContentContext';

type FormState = {
  firstName: string;
  lastName: string;
  gender: string;
  email: string;
  contact: string;
  currentLocation: string;
  preferredLocations: string[];
  sectors: string[];
  subsectors: string[];
  password: string;
  confirmPassword: string;
  resume?: File | null;
  captcha: string;
};

const SignUp: React.FC = () => {
  const { data, asset } = useSiteContentContext();
  const { sectorOptions, locationOptions, subsectorBySector } = data;

  const [form, setForm] = useState<FormState>({
    firstName: '',
    lastName: '',
    gender: '',
    email: '',
    contact: '',
    currentLocation: '',
    preferredLocations: [],
    sectors: [],
    subsectors: [],
    password: '',
    confirmPassword: '',
    resume: null,
    captcha: '',
  });

  const passwordMismatch = !!(form.password && form.confirmPassword && form.password !== form.confirmPassword);

  const availableSubsectors = useMemo(() => {
    const collected = new Set<string>();
    form.sectors.forEach((id) => {
      subsectorBySector[id]?.forEach((s) => collected.add(s));
    });
    return Array.from(collected);
  }, [form.sectors, subsectorBySector]);

  const handleChange = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleMultiSelect = (field: keyof FormState) => (e: React.ChangeEvent<HTMLSelectElement>) => {
    const values = Array.from(e.target.selectedOptions).map((o) => o.value);
    setForm((prev) => ({ ...prev, [field]: values }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, resume: e.target.files ? e.target.files[0] : null }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordMismatch) return;
    // TODO: replace with API call
    // eslint-disable-next-line no-console
    console.log('Sign up payload', form);
    alert('Submitted (mock). Replace with API call.');
  };

  return (
    <Layout active="/sign-up">
      <div className="container-fluid breadcrumb">
        <div className="breadcrumb-row">
          <ul className="list-inline">
            <li>
              <Link to="/"><i className="fa fa-home"></i> Home</Link>
            </li>
            <li>Sign Up</li>
          </ul>
        </div>
      </div>

      <div className="content-inner-2">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="card browse-job radius-sm m-auto">
                <form onSubmit={handleSubmit} className="p-a20" noValidate>
                  <h4 className="font-weight-700 m-b5">PERSONAL INFORMATION</h4>
                  <p className="font-weight-600">If you have an account with us, please log in.</p>
                  <div className="row">
                    <div className="col-lg-4 col-md-4">
                      <div className="form-group">
                        <label className="font-weight-700">
                          <span className="text-danger">*</span>First Name
                        </label>
                        <input
                          name="firstName"
                          className="form-control"
                          placeholder="First Name"
                          required
                          value={form.firstName}
                          onChange={handleChange('firstName')}
                        />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-4">
                      <div className="form-group">
                        <label className="font-weight-700">
                          <span className="text-danger">*</span>Last Name
                        </label>
                        <input
                          name="lastName"
                          className="form-control"
                          placeholder="Last Name"
                          required
                          value={form.lastName}
                          onChange={handleChange('lastName')}
                        />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-4">
                      <div className="form-group">
                        <label className="font-weight-700">Gender</label>
                        <select
                          name="gender"
                          className="form-control"
                          required
                          value={form.gender}
                          onChange={handleChange('gender')}
                        >
                          <option value="" disabled>
                            Select Gender
                          </option>
                          <option value="F">Female</option>
                          <option value="M">Male</option>
                          <option value="O">Prefer Not To Say</option>
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-4">
                      <div className="form-group">
                        <label className="font-weight-700">
                          <span className="text-danger">*</span>E-MAIL
                        </label>
                        <input
                          name="email"
                          className="form-control"
                          placeholder="Your Email Address"
                          required
                          type="email"
                          value={form.email}
                          onChange={handleChange('email')}
                        />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-4">
                      <div className="form-group">
                        <label className="font-weight-700">
                          <span className="text-danger">*</span>Contact No
                        </label>
                        <input
                          name="contact"
                          className="form-control"
                          placeholder="Your Contact No"
                          required
                          value={form.contact}
                          onChange={handleChange('contact')}
                        />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-4">
                      <div className="form-group">
                        <label className="font-weight-700">
                          <span className="text-danger">*</span>Current Location
                        </label>
                        <select
                          name="currentLocation"
                          className="form-control"
                          required
                          value={form.currentLocation}
                          onChange={handleChange('currentLocation')}
                        >
                          <option value="" disabled>
                            Select Location
                          </option>
                          {locationOptions.map((loc) => (
                            <option key={loc} value={loc}>
                              {loc}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-4">
                      <div className="form-group">
                        <label className="font-weight-700">Preferred Location</label>
                        <select
                          name="preferredLocations"
                          className="form-control"
                          multiple
                          value={form.preferredLocations}
                          onChange={handleMultiSelect('preferredLocations')}
                        >
                          {locationOptions.map((loc) => (
                            <option key={loc} value={loc}>
                              {loc}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-4">
                      <div className="form-group">
                        <label className="font-weight-700">
                          <span className="text-danger">*</span>Password
                        </label>
                        <input
                          name="password"
                          className="form-control"
                          placeholder="Password"
                          type="password"
                          required
                          value={form.password}
                          onChange={handleChange('password')}
                        />
                      </div>
                    </div>
                    <div className="col-lg-4 col-md-4">
                      <div className="form-group">
                        <label className="font-weight-700">
                          <span className="text-danger">*</span>Confirm Password
                        </label>
                        <input
                          name="confirmPassword"
                          className="form-control"
                          placeholder="Confirm Password"
                          type="password"
                          required
                          value={form.confirmPassword}
                          onChange={handleChange('confirmPassword')}
                        />
                        {passwordMismatch && <span className="text-danger">Passwords do not match.</span>}
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                      <div className="form-group">
                        <label className="font-weight-700">
                          <span className="text-danger">*</span>Sector
                        </label>
                        <select
                          name="sectors"
                          className="form-control"
                          multiple
                          required
                          value={form.sectors}
                          onChange={handleMultiSelect('sectors')}
                        >
                          {sectorOptions.map((sector) => (
                            <option key={sector.id} value={sector.id}>
                              {sector.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-6 col-md-6">
                      <div className="form-group">
                        <label className="font-weight-700">
                          <span className="text-danger">*</span>Subsector
                        </label>
                        <select
                          name="subsectors"
                          className="form-control"
                          multiple
                          required
                          value={form.subsectors}
                          onChange={handleMultiSelect('subsectors')}
                        >
                          {availableSubsectors.length === 0 && <option disabled value="">Select Sector first</option>}
                          {availableSubsectors.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-lg-12 col-md-12">
                      <div className="form-group">
                        <label className="font-weight-700">Upload Resume (PDF only)</label>
                        <div className="input-group">
                          <input
                            type="file"
                            className="form-control"
                            name="resume"
                            accept=".pdf"
                            onChange={handleFile}
                          />
                        </div>
                      </div>
                    </div>
                    <div className="col-lg-12 col-md-12">
                      <div className="form-group">
                        <label className="font-weight-700">
                          <span className="text-danger">*</span>Enter CAPTCHA
                        </label>
                        <div className="d-flex align-items-center">
                          <input
                            name="captcha"
                            className="form-control me-2"
                            required
                            placeholder="Enter CAPTCHA"
                            value={form.captcha}
                            onChange={handleChange('captcha')}
                          />
                          <img src={asset('/images/captcha-placeholder.png')} alt="CAPTCHA" style={{ height: '40px' }} />
                          <button type="button" className="btn btn-sm btn-secondary ms-2" onClick={() => alert('Refresh captcha (mock)')}>
                            ↻
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-left">
                    <button type="submit" className="site-button" disabled={passwordMismatch}>
                      Sign Up
                    </button>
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

export default SignUp;
