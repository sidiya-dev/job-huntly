import Container from "../../../components/layouts/Container";
import Grid2Cols from "../../../components/layouts/Grid2Cols";
import SectionHeader from "../../../components/SectionHeader";
import rectangle from "../../../assets/Rectangle.svg";
import LatestJobCard from "../../../components/LatestJobCard";
import type {
  ButtonVariants,
  LatestJobType,
} from "../../../types";

import { latestJobs } from "../../../data/latestJobs";
import { headings } from "../../../data/sectionHeadings";

import { getText } from "../../../global";

const LatestJobs = () => {

  return (
    <section className="relative mt-16 bg-lightGray dark:bg-transparent md:[clip-path:polygon(10%_0%,100%_0,100%_100%,0_100%,0_10%)]">
      <Container className="py-10">
        <SectionHeader
          label={getText(headings.explore.title[0].text)}
          hightLight={getText(headings.explore.title[1].text)}
          linkLabel={getText(headings.explore.linkLabel)}
          linkTo="/jobs"
        />
        <Grid2Cols className="mt-6">
          {latestJobs.map((job, index) => {
            const translatedLatestJob: LatestJobType = {
              logo: job.logo,
              company: getText(job.company),
              title: getText(job.title),
              location: getText(job.location),
              employmentType: {
                label: getText(job.employmentType.label),
                color: job.employmentType.color as ButtonVariants,
              },
              categories: job.categories.map((category) => ({
                label: getText(category.label),
                color: category.color as ButtonVariants,
              })),
            };
            return (
              <LatestJobCard key={index} latestJob={translatedLatestJob} />
            );
          })}
        </Grid2Cols>
      </Container>
      <img
        src={rectangle}
        alt=""
        className="hidden lg:block lg:dark:hidden absolute -top-[270px] right-24 -z-10 h-[400px]"
      />
      <img
        src={rectangle}
        alt=""
        className="hidden lg:block lg:dark:hidden absolute bottom-0 right-5 -z-10 h-[400px]"
      />
      <img
        src={rectangle}
        alt=""
        className="hidden lg:block lg:dark:hidden absolute -bottom-24 -z-10 right-[200px]  h-[300px]"
      />
    </section>
  );
};

export default LatestJobs;
