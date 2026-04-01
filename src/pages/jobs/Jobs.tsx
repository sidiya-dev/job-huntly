import Footer from "../../components/Footer";
import Header from "../../components/Header";
import AllJobs from "./sections/AllJobs";
import Hero from "./sections/Hero";

const Jobs = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AllJobs />
        <Footer />
      </main>
    </>
  );
};

export default Jobs;
