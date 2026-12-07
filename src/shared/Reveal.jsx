import { cn } from "@/lib/utils";
import useInView from "@/hooks/useInView";

/**
 * Fades / slides its children in when they scroll into view.
 * direction: "up" | "down" | "left" | "right" | "zoom"
 */
const Reveal = ({ as: Tag = "div", direction = "up", delay = 0, className, style, children, ...rest }) => {
  const [ref, inView] = useInView();

  return (
    <Tag
      ref={ref}
      data-direction={direction}
      className={cn("reveal", inView && "is-visible", className)}
      style={{ "--reveal-delay": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
