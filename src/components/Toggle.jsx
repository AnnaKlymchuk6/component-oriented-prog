import { useDispatch, useSelector } from "react-redux";
import { selectIsDark, toggleTheme } from "../store/themeSlice";

function Toggle() {
    const isDark = useSelector(selectIsDark);
    const dispatch = useDispatch();

    function handleToggle() {
        dispatch(toggleTheme());
    }

    return (
        <button className="theme-toggle" onClick={handleToggle}>
            {isDark ? "Light mode" : "Dark mode"}
        </button>
    );
}

export default Toggle;
