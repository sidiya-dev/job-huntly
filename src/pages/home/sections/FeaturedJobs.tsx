import Container from "../../../components/layouts/Container";
import Grid4Cols from "../../../components/layouts/Grid4Cols";
import SectionHeader from "../../../components/SectionHeader";
import FeaturedJobCard from "../../../components/FeaturedJobCard";

import type {
  FeaturedJobType,
  ButtonVariants,
} from "../../../types";

import { getText } from "../../../global.ts";

import {jobsData} from "../../../data/featuredJobs.ts"
import { headings } from "../../../data/sectionHeadings";

const FeaturedJobs = () => {

  return (
    <Container as="section" className="mt-16">
      <SectionHeader
        label={getText(headings.explore.title[0].text)}
        hightLight={getText(headings.explore.title[0].text)}
        linkLabel={getText(headings.explore.linkLabel)}
        linkTo="/jobs"
      />
      <Grid4Cols as="ul" className="mt-7">
        {jobsData.map((job) => {
          const translatedJob: FeaturedJobType = {
            companyLogo: job.companyLogo,
            companyName: getText(job.companyName),
            jobTitle: getText(job.jobTitle),
            location: getText(job.location),
            jobType: getText(job.jobType),
            description: getText(job.description),
            categories: job.categories.map((cat) => ({
              label: getText(cat.label),
              color: cat.color as ButtonVariants,
            })),
          };

          return (
            <li key={job.id}>
              <FeaturedJobCard featuredJob={translatedJob} />
            </li>
          );
        })}
      </Grid4Cols>
    </Container>
  );
};

export default FeaturedJobs;
