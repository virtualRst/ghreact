import React, { useMemo, useState } from 'react';
import Layout from '../Layout';
import { useSiteContentContext } from '../../lib/siteContentContext';

type Tab = 'login' | 'forgot';

const Login: React.FC = () => {
  const { asset } = useSiteContentContext();
  const [activeTab, setActiveTab] = useState<Tab>('login');
  const [showPassword, setShowPassword] = useState(false);

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
    captcha: '',
  });

  const [forgotForm, setForgotForm] = useState({
    email: '',
    captcha: '',
  });

  const captchaSrc = useMemo(() => asset('/images/captcha-placeholder.png'), [asset]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: replace with real login API when available
    alert(`Login attempt (mock): ${loginForm.email}`);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: replace with real forgot-password API when available
    alert(`Reset attempt (mock): ${forgotForm.email}`);
  };

  const refreshCaptcha = () => {
    // In lieu of backend captcha, just force a cache-bust on the placeholder
    return `${captchaSrc}?t=${Date.now()}`;
  };

  return (
    <Layout active="/login">
      <div className="container-fluid breadcrumb">
        <div className="breadcrumb-row">
          <ul className="list-inline">
            <li>
              <a href="/"><i className="fa fa-home"></i> Home</a>
            </li>
            <li>Login</li>
          </ul>
        </div>
      </div>

      <div className="content-inner-2">
        <div className="container-fluid">
          <div className="max-w500 m-auto">
            <div className="p-a30 card browse-job radius-sm">
              <div className="tab-content nav">
                {/* Login Form */}
                <form
                  id="fmlogin"
                  className={`tab-pane col-12 p-a0 ${activeTab === 'login' ? 'active' : 'fade'}`}
                  onSubmit={handleLoginSubmit}
                  noValidate
                >
                  <h4 className="font-weight-700">LOGIN</h4>
                  <p className="font-weight-600">If you have an account with us, please log in.</p>

                  <div className="form-group">
                    <label htmlFor="txtemail">
                      <span className="text-danger">*</span>E-MAIL
                    </label>
                    <input
                      name="txtemail"
                      id="txtemail"
                      className="form-control"
                      placeholder="Your Email Address"
                      type="email"
                      required
                      value={loginForm.email}
                      onChange={(e) => setLoginForm((f) => ({ ...f, email: e.target.value }))}
                    />
                  </div>

                  <div className="form-group">
                    <label className="font-weight-700" htmlFor="txtpassword">
                      <span className="text-danger">*</span>Password
                    </label>
                    <div className="input-group">
                      <input
                        name="txtpassword"
                        id="txtpassword"
                        required
                        className="form-control me-0"
                        placeholder="Type Password"
                        type={showPassword ? 'text' : 'password'}
                        value={loginForm.password}
                        onChange={(e) => setLoginForm((f) => ({ ...f, password: e.target.value }))}
                      />
                      <span className="input-group-text" style={{ cursor: 'pointer' }} onClick={() => setShowPassword((s) => !s)}>
                        <i className={`fa ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                      </span>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="captcha_input_fmlogin">
                      <span className="text-danger">*</span>Enter CAPTCHA
                    </label>
                    <div className="d-flex align-items-center">
                      <input
                        name="captcha_input_fmlogin"
                        id="captcha_input_fmlogin"
                        className="form-control me-2"
                        required
                        placeholder="Enter CAPTCHA"
                        type="text"
                        value={loginForm.captcha}
                        onChange={(e) => setLoginForm((f) => ({ ...f, captcha: e.target.value }))}
                      />
                      <img src={refreshCaptcha()} alt="CAPTCHA" id="captcha-img-fmlogin" style={{ height: '40px' }} />
                      <button type="button" className="btn btn-sm btn-secondary ms-2" onClick={() => setLoginForm((f) => ({ ...f, captcha: '' }))}>
                        ↻
                      </button>
                    </div>
                  </div>

                  <div className="text-left">
                    <button className="site-button" type="submit" name="btnsubmit" id="btnsubmit">
                      <i className="fa fa-lock"></i> Login
                    </button>
                    <a className="m-l5 m-t15 forget-pass float-end" onClick={() => setActiveTab('forgot')}>
                      <i className="fa fa-unlock-alt"></i> Forgot Password?
                    </a>
                  </div>
                  <hr className="dis-block signup" />
                  <a href="/sign-up" className="m-t5 site-button dis-block signup">
                    <i className="fa fa-user"></i> Create an Account
                  </a>
                </form>

                {/* Forgot Form */}
                <form
                  id="fmforgot"
                  className={`tab-pane col-12 p-a0 ${activeTab === 'forgot' ? 'active' : 'fade'}`}
                  onSubmit={handleForgotSubmit}
                  noValidate
                >
                  <h4 className="font-weight-700">FORGOT PASSWORD ?</h4>
                  <p className="font-weight-600"></p>

                  <div className="form-group">
                    <label htmlFor="txtemailid">
                      <span className="text-danger">*</span>E-MAIL
                    </label>
                    <input
                      name="txtemailid"
                      id="txtemailid"
                      required
                      className="form-control"
                      placeholder="Your Email Address"
                      type="email"
                      value={forgotForm.email}
                      onChange={(e) => setForgotForm((f) => ({ ...f, email: e.target.value }))}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="captcha_input_fmforgot">
                      <span className="text-danger">*</span>Enter CAPTCHA
                    </label>
                    <div className="d-flex align-items-center">
                      <input
                        id="captcha_input_fmforgot"
                        name="captcha_input_fmforgot"
                        className="form-control me-2"
                        required
                        placeholder="Enter CAPTCHA"
                        type="text"
                        value={forgotForm.captcha}
                        onChange={(e) => setForgotForm((f) => ({ ...f, captcha: e.target.value }))}
                      />
                      <img src={refreshCaptcha()} alt="CAPTCHA" id="captcha-img-fmforgot" style={{ height: '40px' }} />
                      <button type="button" className="btn btn-sm btn-secondary ms-2" onClick={() => setForgotForm((f) => ({ ...f, captcha: '' }))}>
                        ↻
                      </button>
                    </div>
                  </div>

                  <div className="text-left">
                    <a className="site-button gray" onClick={() => setActiveTab('login')}>
                      Back
                    </a>
                    <button className="site-button float-end" type="submit" name="btnforget" id="btnforget">
                      Submit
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

export default Login;
