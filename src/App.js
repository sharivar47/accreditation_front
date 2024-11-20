import {BrowserRouter, Navigate, Route, Routes} from "react-router-dom";
import AdminLayout from "./components/layouts/Layout";
import GlobalLoading from "./components/ui/GlobalLoading";
import {ToastContainer} from "react-toastify";
import Login from "./pages/authentication/Login";
import useIsLogin from "./dev/hooks/useIsLogin";
import SelectRole from "./pages/authentication/SelectRole";

function App() {
    const isLogin = useIsLogin();

  return (
      <div className="App">
          <GlobalLoading/>
        <BrowserRouter>
            <Routes>
              {/*<Route path="register" element={isLogin ? <Navigate to="/" replace/> : <Register/>}/>*/}
              <Route path="login" element={<Login/>}/>
              <Route path="select-role-login" element={<SelectRole/>}/>
              <Route path="*" element={isLogin ? <AdminLayout/> : <Navigate to="/login" replace/>}/>
            </Routes>
        </BrowserRouter>
          <ToastContainer rtl={true} position="bottom-left"/>
      </div>
  );
}

export default App;
