import { LoaderIcon } from "lucide-react";
import PropTypes from "prop-types";
import { cn } from "@/lib/utils";

function SpinnerWithOverlay({ className, ...props }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-[1px]">
      <LoaderIcon
        role="output"
        aria-label="Loading"
        className={cn("size-10 animate-spin text-white", className)}
        {...props}
      />
    </div>
  );
}

SpinnerWithOverlay.propTypes = {
  className: PropTypes.string,
};

export default SpinnerWithOverlay;
