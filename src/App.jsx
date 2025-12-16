import useCounter from "./Hooks/useCounter";
import useToggle from "./Hooks/useToggle";
import useLocalStorage from "./Hooks/useLocalStorage";
import useFetch from "./Hooks/useFetch";
import useInput from "./Hooks/useInput";
import useDebounce from "./Hooks/useDebounce";
import usePrevious from "./Hooks/usePrevious";
import useHover from "./Hooks/useHover";
import useTitle from "./Hooks/useTitle";
import useTimeout from "./Hooks/useTimeout";
import useClipboard from "./Hooks/useClipboard";
import useMediaQuery from "./Hooks/useMediaQuery";
import useOnlineStatus from "./Hooks/useOnlineStatus";

function App() {
  const { count, increment, decrement, reset } = useCounter();
  const [isOpen, toggle] = useToggle();
  const [theme, setTheme] = useLocalStorage("theme", "dark");
  const { data, loading } = useFetch("https://jsonplaceholder.typicode.com/posts/1");
  const name = useInput("");
  const debouncedName = useDebounce(name.value, 500);
  const prevName = usePrevious(name.value);
  const [hovered, ref] = useHover();
  const { copy } = useClipboard();
  const isMobile = useMediaQuery("(max-width:768px)");
  const online = useOnlineStatus();

  useTitle("Custom Hooks App");
  useTimeout(() => console.log("Timeout triggered"), 3000);

  return (
    <div style={{ padding: 20 }}>
      <h1>Custom Hooks Demo</h1>

      <p>Counter: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>

      <hr />

      <button onClick={toggle}>{isOpen ? "Close" : "Open"}</button>

      <hr />

      <p>Theme: {theme}</p>
      <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
        Toggle Theme
      </button>

      <hr />

      <input placeholder="Type name" {...name} />
      <p>Current: {name.value}</p>
      <p>Previous: {prevName}</p>
      <p>Debounced: {debouncedName}</p>

      <hr />

      <div ref={ref} style={{ padding: 20, background: hovered ? "lightgreen" : "#ccc" }}>
        Hover Me
      </div>

      <hr />

      <button onClick={() => copy("Copied!")}>Copy Text</button>

      <hr />

      <p>{isMobile ? "Mobile View" : "Desktop View"}</p>
      <p>Status: {online ? "Online" : "Offline"}</p>

      <hr />

      {loading ? "Loading..." : data?.title}
    </div>
  );
}

export default App;