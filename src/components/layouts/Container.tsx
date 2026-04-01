import { type JSX } from "react";

type ContainerProps = {
  children: React.ReactNode;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
};

const Container = ({ children, className = "", as: Component = "div" }: ContainerProps) => {
  return (
    <Component className={`max-w-screen-lg mx-auto px-4 ${className}`}>
      {children}
    </Component>
  );
};

export default Container;
