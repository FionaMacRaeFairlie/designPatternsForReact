import { useEffect } from "react";

const withLogger = (WrappedComponent) => {
  return function EnhancedComponent(props) {
    useEffect(() => {
      console.log(
        `Component mounted: ${
          WrappedComponent.displayName || WrappedComponent.name || "Component"
        }`
      );
    }, []);
    return <WrappedComponent {...props} />;
  };
};

export default withLogger