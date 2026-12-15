import { useEffect, useState } from "react";

function buildUrl(url, params) {
    if (params === undefined) {
        return url;
    }

    const parts = [];
    const keys = Object.keys(params);

    keys.forEach(function (key) {
        const value = params[key];

        if (value !== "" && value !== undefined) {
            parts.push(key + "=" + encodeURIComponent(value));
        }
    });

    if (parts.length === 0) {
        return url;
    }

    return url + "?" + parts.join("&");
}

function useFetch(url, params) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const requestUrl = buildUrl(url, params);

    useEffect(function () {
        let ignore = false;

        setLoading(true);
        setError("");

        fetch(requestUrl)
            .then(function (response) {
                if (response.ok === false) {
                    throw new Error("Request failed");
                }

                return response.json();
            })
            .then(function (result) {
                if (ignore === false) {
                    setData(result);
                    setLoading(false);
                }
            })
            .catch(function () {
                if (ignore === false) {
                    setError("Could not load data");
                    setLoading(false);
                }
            });

        return function () {
            ignore = true;
        };
    }, [requestUrl]);

    return { data, loading, error };
}

export default useFetch;
