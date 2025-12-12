// src/components/Home/JobListings.tsx
import React from "react";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  experience: string;
  salary: string;
  postedOn: string;
  image: string;
}

interface Props {
  jobs: Job[];
}

const JobListings: React.FC<Props> = ({ jobs }) => {
  return (
    <section className="section-full p-t80 p-b50 bg-light">
      <div className="container">
        <div className="section-head text-center mb-5">
          <h2 className="text-primary">Recent Jobs</h2>
          <p className="text-muted">
            Explore some of the latest openings from our partner companies.
          </p>
        </div>

        <div className="row">
          {jobs.map((job) => (
            <div key={job.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm border-0">
                <img
                  src={job.image}
                  alt={job.title}
                  className="card-img-top"
                  style={{ height: "180px", objectFit: "cover" }}
                />
                <div className="card-body">
                  <h5 className="fw-bold mb-1">{job.title}</h5>
                  <p className="text-muted mb-2">{job.company}</p>
                  <p className="mb-1">
                    <i className="fas fa-map-marker-alt text-primary me-1"></i>
                    {job.location}
                  </p>
                  <p className="mb-1">
                    <i className="fas fa-briefcase text-primary me-1"></i>
                    {job.experience}
                  </p>
                  <p className="mb-1">
                    <i className="fas fa-rupee-sign text-primary me-1"></i>
                    {job.salary}
                  </p>
                </div>
                <div className="card-footer bg-white border-0 text-center pb-3">
                  <small className="text-muted">
                    Posted on {job.postedOn}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <a href="/jobs" className="btn btn-primary">
            View All Jobs
          </a>
        </div>
      </div>
    </section>
  );
};

export default JobListings;
