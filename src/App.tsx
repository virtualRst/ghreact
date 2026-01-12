import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useSiteContentContext } from './lib/siteContentContext';
import Home from './components/Home/Home';
import AboutUs from './components/AboutUs/AboutUs';
import Closures from './components/Closures/Closures';
import Jobs from './components/Jobs/Jobs';
import Insights from './components/Insights/Insights';
import Contact from './components/Contact/Contact';
import SignUp from './components/SignUp/SignUp';
import PrivacyPolicy from './components/Static/PrivacyPolicy';
import TermsConditions from './components/Static/TermsConditions';
import Disclaimer from './components/Static/Disclaimer';
import Login from './components/Static/Login';
import '../public/css/plugins.css';
// import "../public/plugins/bootstrap/css/bootstrap.min.css";
// import "../public/plugins/font-awesome/css/all.min.css";
// import "../public/plugins/themify/themify-icons.css";
// import "../public/plugins/owl-carousel/owl.carousel.css";
// import "../public/plugins/bootstrap-select/bootstrap-select.min.css";
// import "../public/plugins/magnific-popup/magnific-popup.css";
// import "../public/plugins/scroll/scrollbar.css";
// import "../public/plugins/lightgallery/css/lightgallery.min.css";
// import "../public/plugins/switcher/switcher.css";
import '../public/css/style.css';
import '../public/css/templete.css';
import '../public/css/skin/skin-1.css';
import '../public/css/dark-layout.css';
import '../public/css/animate.css';
import '../public/css/jquery.toast.min.css';

function App() {
  const { loading, error } = useSiteContentContext();

  if (loading) {
    return (
      <div className="page-wraper">
        <div className="page-content fullwidth d-flex align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
          <div>Loading site content...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-wraper">
        <div className="page-content fullwidth d-flex align-items-center justify-content-center" style={{ minHeight: '60vh' }}>
          <div className="text-center">
            <p className="text-danger">Failed to load site content.</p>
            <p className="text-muted">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/closures" element={<Closures />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-condition" element={<TermsConditions />} />
        <Route path="/disclaimer" element={<Disclaimer />} />
        <Route path="/login" element={<Login />} />
        {/* Alias for legacy path */}
        <Route path="/closure" element={<Closures />} />
      </Routes>
    </Router>
  );
}

export default App;