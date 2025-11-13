import MouseTracker from "./RenderProps";
import withLogger from "./EnhancedComponent";
import Parent from "./Parent";
import Child from "./Child";
import ControlledInput from "./ControlledFormComponent";
import UncontrolledInput from "./UncontrolledFormComponent";
import useFetch from "./useFetch";

const ExampleComponent = () => <h2>Hello, World!</h2>;
const EnhancedExample = withLogger(ExampleComponent);

const App = () => {
  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts"
  );
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ display: "block", width: "600px", padding: "15px" }}>
      <EnhancedExample />;
      {/* <MouseTracker>
        {(position) => (
          <p>
            Mouse Position: {position.x},{position.y}
          </p>
        )}
      </MouseTracker>
      <Parent>
        <Child />
      </Parent>
      <ControlledInput />
      <UncontrolledInput />
      <ul>
        <h2> Custom Hook Fetch Data </h2>
        {data.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul> */}
    </div>
  );
};
export default App;
