import Container from "../../../components/layouts/Container";
import Grid4Cols from "../../../components/layouts/Grid4Cols";
import SectionHeader from "../../../components/SectionHeader";
import JobCard from "../../../components/CategoryCard";
import Button from "../../../components/Button";
import dashboard from "../../../assets/dashbord.png";
import type {
  CategoryType,
} from "../../../types";

import {getText}  from "../../../global";
import { categories } from "../../../data/jobsCategories";
import { headings } from "../../../data/sectionHeadings";
import { ctaSection } from "../../../data/cta";
const ExploreJobs = () => {
  
  return (
    <Container as="section">
      <SectionHeader
        label={ getText(headings.explore.title[0].text)}
        hightLight={getText(headings.explore.title[1].text)}
        linkLabel={getText(headings.explore.linkLabel)}
        linkTo="/jobs"
      />
      <Grid4Cols className="mt-7">
        {categories.map((category, index) => {
          const translatedCategory: CategoryType = {
            icon: category.icon,
            name: getText(category.name),
            jobs: category.jobs,
          };
          return <JobCard category={translatedCategory} key={index} />;
        })}
      </Grid4Cols>
      <div className="flex flex-col md:flex-row md:items-center gap-6 mt-7 p-10 pb-0 md:pt-24 md:px-16 text-neutrals-0 relative">
        <div className="flex flex-col gap-5 flex-1 z-10">
          <h3 className="text-4xl font-semibold max-w-sm">
            {getText(ctaSection.title)}
          </h3>
          <p>{getText(ctaSection.description)}</p>
          <Button variant="SECONDARY" className="w-fit">
            {getText(ctaSection.buttonLabel)}
          </Button>
        </div>
        <div className="flex-1 z-10">
          <img src={dashboard} alt="dashboard" />
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-primary  md:[clip-path:polygon(90%_0%,0%_0,0%_71%,10%_100%,100%_100%,100%_100px)]"></div>
      </div>
    </Container>
  );
};

export default ExploreJobs;
