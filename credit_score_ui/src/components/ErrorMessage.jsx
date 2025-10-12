import React from "react";

/**
 * Renders an error message if the error prop is truthy.
 * Used to show form errors, for reusability
 *
 * @param {{ error: { message: string } }} props
 * @returns {ReactElement}
 */

const ErrorMessage = ({ error }) => {
  if (!error) return null;
  return (
    <p className="text-red-500 text-xs text-left mt-0">
      {error.message}
    </p>
  );
};

export default ErrorMessage;