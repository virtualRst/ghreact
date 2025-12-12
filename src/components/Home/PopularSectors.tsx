// src/components/Home/PopularSectors.tsx
import React from "react";

interface Sector {
  id: number;
  name: string;
  icon: string;
  description: string;
}

interface Props {
  sectors: Sector[];
  counters: {
    clients: number;
    years: number;
    employees: number;
  };
}

const PopularSectors: React.FC<Props> = ({ sectors, counters }) => {
  return (
    <section className="section-full bg-white p-t80 p-b80">
      <div className="container">
        <div className="section-head text-center mb-5">
          <h2 className="text-primary">Popular Sectors</h2>
          <p className="text-muted">
            We specialize across multiple industries — helping organizations find the right talent.
          </p>
        </div>

        {/* Counters */}
        <div className="row text-center mb-5">
          <div className="col-md-4">
            <h3 className="fw-bold text-primary">{counters.clients}+</h3>
            <p>Clients Served</p>
          </div>
          <div className="col-md-4">
            <h3 className="fw-bold text-primary">{counters.years}+</h3>
            <p>Years of Service</p>
          </div>
          <div className="col-md-4">
            <h3 className="fw-bold text-primary">{counters.employees}+</h3>
            <p>Employees Network</p>
          </div>
        </div>

        {/* Sectors grid */}
        <div className="row">
          {sectors.map((sector) => (
            <div key={sector.id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">
                    <img
                      src={sector.icon}
                      alt={sector.name}
                      width={60}
                      height={60}
                    />
                  </div>
                  <h5 className="fw-bold mb-2">{sector.name}</h5>
                  <p className="text-muted">{sector.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularSectors;
