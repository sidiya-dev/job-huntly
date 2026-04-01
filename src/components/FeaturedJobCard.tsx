import React from "react";
import Button from "./Button";
import CategoryButton from "./CategoryButton";
import type { FeaturedJobType } from "../types";

type JobCardProps = {
  featuredJob: FeaturedJobType;
  className?: string;
};

const FeaturedJobCard: React.FC<JobCardProps> = ({
  featuredJob: featuredJob,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col gap-4 bg-neutrals-0 p-6 text-neutrals-60 border border-borderLight shadow-sm hover:shadow-md transition-shadow duration-200 ${className}`}
    >
      <div className="flex items-center justify-between">
        <img
          src={featuredJob.companyLogo}
          alt={`${featuredJob.companyName} logo`}
          className="w-9"
        />
        <Button variant="OUTLINE" className="px-3 py-1 text-xs">
          {featuredJob.jobType}
        </Button>
      </div>
      <h3 className="text-xl text-neutrals-100 font-semibold">
        {featuredJob.jobTitle}
      </h3>
      <div className="flex items-center gap-2 text-sm text-neutrals-80">
        <p>{featuredJob.companyName}</p>
        <span className="w-1 h-1 rounded-full bg-neutrals-80"></span>
        <address className="not-italic">{featuredJob.location}</address>
      </div>
      <p>
        {featuredJob.description?.slice(0, 40)}
        {featuredJob.description?.length > 40 && "..."}
      </p>
      <div className="flex flex-wrap items-center gap-2">
        {featuredJob.categories.map((cat, index) => (
          <CategoryButton key={index} variant={cat.color}>
            {cat.label}
          </CategoryButton>
        ))}
      </div>
    </div>
  );
};

export default FeaturedJobCard;
