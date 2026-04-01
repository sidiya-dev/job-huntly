import React from "react";
import CategoryButton from "./CategoryButton";
import type { LatestJobType } from "../types";

type LatestJobCardProps = {
  latestJob: LatestJobType;
  className?: string;
};

const LatestJobCard: React.FC<LatestJobCardProps> = ({
  latestJob,
  className = "",
}) => {
  return (
    <div
      className={`flex items-start gap-4 bg-neutrals-0 p-6 border border-borderLight shadow-sm hover:shadow-md transition-all ${className}`}
    >
      <img
        src={latestJob.logo}
        alt={`${latestJob.company} logo`}
        className="w-12"
      />
      <div className="flex flex-col gap-3">
        <h3 className="text-xl text-neutrals-100 font-semibold">
          {latestJob.title}
        </h3>

        <div className="flex items-center gap-2 text-sm text-neutrals-80">
          <p>{latestJob.company}</p>
          <span className="w-1 h-1 rounded-full bg-neutrals-80"></span>
          <address className="not-italic">{latestJob.location}</address>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <CategoryButton variant={latestJob.employmentType.color}>
            {latestJob.employmentType.label}
          </CategoryButton>
          <span className="w-px h-6 bg-borderLight"></span>
          {latestJob.categories.map((category, i) => (
            <CategoryButton key={i} variant={category.color}>
              {category.label}
            </CategoryButton>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestJobCard;
