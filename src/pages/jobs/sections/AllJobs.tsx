import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import Container from "../../../components/layouts/Container";
import { useState } from "react";

const AllJobs = () => {
  const [isActive, setIsActive] = useState<boolean>(false);
  const Icon = isActive ? FiChevronUp : FiChevronDown;

  return (
    <Container as="section" className="mt-16">
      <div className="flex justify-between">
        <div>
          <h2 className="text-3xl font-bold">All Jobs</h2>
          <p className="text-neutrals-60">Showing 73 results</p>
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="text-neutrals-60">Sort by:</p>
            <div className="flex items-center relative">
              <ul className={`absolute top-0 left-0 ${isActive? "" : "hidden"}`}>
                <li>Most relevant</li>
                <li>latest</li>
                <li>oldest</li>
              </ul>
              <div className="flex items-center" onClick={() => {setIsActive((prev) => !prev) }} >
                <p>Most relevant</p>
                <Icon className="text-xl text-primary" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default AllJobs;
