import type { JSX } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
    as?: keyof JSX.IntrinsicElements;
};

const Grid4Cols = ({ children, className = "" , as: Component = "div"}: Props) => (
  <Component className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
    {children}
  </Component>
);

export default Grid4Cols;
