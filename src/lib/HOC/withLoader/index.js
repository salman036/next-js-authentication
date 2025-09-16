import React from 'react'

function withLoader(WrappedComponent) {
    return function EnhancedComponent(props) {
      if (props.loading) {
        return <p>Loading...</p>;
      }
      return <WrappedComponent {...props} />;
    };
  }
export default withLoader
