import { useDispatch, useSelector } from "react-redux";
import { Button } from "../design-system";
import { selectIsDark, toggleTheme } from "../store/themeSlice";

function Toggle() {
    const isDark = useSelector(selectIsDark);
    const dispatch = useDispatch();

    function handleToggle() {
        dispatch(toggleTheme());
    }

    let label = "Dark mode";

    if (isDark) {
        label = "Light mode";
    }

    return (
        <Button onClick={handleToggle}>
            {label}
        </Button>
    );
}

export default Toggle;
