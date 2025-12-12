// src/components/Home/data.ts
export const homeData = {
    about: {
      shortDescription:
        "GreenHill Consulting LLP specializes in mid-to-senior level executive hiring across diverse industries.",
      imageOne: "/images/about-image.jpg",
      clients: 120,
      yearsOfService: 10,
      employees: 2500,
    },
    counters: {
      clients: 120,
      years: 10,
      employees: 2500,
    },
    popularSectors: [
      {
        id: 1,
        name: "Information Technology",
        icon: "/icons/it.png",
        description: "Connecting top IT professionals with innovative companies.",
      },
      {
        id: 2,
        name: "Finance & Banking",
        icon: "/icons/finance.png",
        description: "Recruiting financial experts for the evolving BFSI sector.",
      },
      {
        id: 3,
        name: "Healthcare",
        icon: "/icons/healthcare.png",
        description: "Matching skilled healthcare leaders with world-class organizations.",
      },
    ],
    jobs: [
      {
        id: 1,
        title: "Software Engineer",
        company: "TechNova Pvt Ltd",
        location: "Bangalore",
        experience: "2–5 years",
        salary: "₹8–12 LPA",
        postedOn: "Oct 15, 2025",
        image: "/images/jobs/software.jpg",
      },
      {
        id: 2,
        title: "Finance Analyst",
        company: "FinTrust Global",
        location: "Mumbai",
        experience: "3–6 years",
        salary: "₹10–14 LPA",
        postedOn: "Oct 10, 2025",
        image: "/images/jobs/finance.jpg",
      },
      {
        id: 3,
        title: "HR Manager",
        company: "PeopleFirst HR",
        location: "Delhi",
        experience: "5–8 years",
        salary: "₹12–16 LPA",
        postedOn: "Oct 05, 2025",
        image: "/images/jobs/hr.jpg",
      },
    ],
    testimonials: [
      {
        id: 1,
        name: "Anita Sharma",
        designation: "HR Head, FinTrust Global",
        message:
          "GreenHill Consulting helped us fill critical leadership roles faster than we expected.",
        image: "/images/testimonials/anita.jpg",
      },
      {
        id: 2,
        name: "Rahul Mehta",
        designation: "Director, TechNova Pvt Ltd",
        message:
          "Their team understood our culture and delivered perfectly matched candidates.",
        image: "/images/testimonials/rahul.jpg",
      },
    ],
    insights: [], // to be used in next step
  };
  