import "./App.css";
import RootLayout from "./layouts/RootLayout";
import WebRoutes from "./routes/WebRoutes";

function App() {
  return (
    <>
      <RootLayout>
        <WebRoutes />
      </RootLayout>
    </>
  );
}

export default App;
