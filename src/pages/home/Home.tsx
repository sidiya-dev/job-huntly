import Footer from "../../components/Footer";
import Header from "../../components/Header";
import { CompaniesWeHelped } from "./sections/CompaniesWeHelped";
import ExploreJobs from "./sections/ExploreJobs";
import FeaturedJobs from "./sections/FeaturedJobs";

import Hero from "./sections/Hero";
import LatestJobs from "./sections/LatestJobs";

const Home = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CompaniesWeHelped />
        <ExploreJobs />
        <FeaturedJobs />
        <LatestJobs />
      </main>
      <Footer />
    </>
  );
};

export default Home;
