import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, Route, Routes } from "react-router";
import { selectIsDark } from "./store/themeSlice";
import { loadCountries } from "./store/countriesSlice";
import "./App.css";
import Toggle from "./components/Toggle";
import CountriesContainer from "./components/CountriesContainer";
import CountryPage from "./pages/CountryPage";
import NotFoundPage from "./pages/NotFoundPage";
import RouteError from "./pages/RouteError";

function AppLayout() {
    const isDark = useSelector(selectIsDark);
    const dispatch = useDispatch();

    useEffect(function () {
        dispatch(loadCountries());
    }, [dispatch]);

    return (
        <div className={isDark ? "dark-theme" : "light-theme"}>
            <div className="page">
                <header className="header">
                    <h1>Countries Dashboard</h1>
                    <Toggle />
                </header>

                <Outlet />
            </div>
        </div>
    );
}

function App() {
    return (
        <Routes>
            <Route element={<AppLayout />} errorElement={<RouteError />}>
                <Route path="/" element={<CountriesContainer />} />
                <Route path="/country/:code" element={<CountryPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    );
}

export default App;
