import { useEffect, useState } from "react";

function useDebounce(value, delay) {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(function () {
        const timerId = setTimeout(function () {
            setDebouncedValue(value);
        }, delay);

        return function () {
            clearTimeout(timerId);
        };
    }, [value, delay]);

    return debouncedValue;
}

export default useDebounce;
