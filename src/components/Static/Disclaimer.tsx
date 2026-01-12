import React from 'react';
import Layout from '../Layout';

const Disclaimer: React.FC = () => {
  return (
    <Layout active="/disclaimer">
      <div className="section-full content-inner-2">
        <div className="container">
          <div className="section-head">
            <h2 className="m-b10">Disclaimer</h2>
            <p>
              This is a placeholder for the Disclaimer. Replace with the official content from the current website to keep legal text and UX
              aligned.
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Disclaimer;
