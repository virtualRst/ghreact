// App.tsx or main.tsx
import React from 'react';
import Home from './components/Home/Home';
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
  return (
    <div className="App">
      <Home />
    </div>
  );
}

export default App;