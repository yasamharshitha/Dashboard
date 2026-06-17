import Loading from "../components/Loading";

const withLoading = (Component) => {
  return function WrappedComponent({ loading, ...props }) {
    if (loading) {
      return <Loading />;
    }

    return <Component {...props} />;
  };
};

export default withLoading;