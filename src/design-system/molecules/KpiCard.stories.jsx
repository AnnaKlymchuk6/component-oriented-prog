import KpiCard from "./KpiCard";

export default {
    title: "Molecules/KpiCard",
    component: KpiCard,
    argTypes: {
        title: {
            description: "Short name of the metric.",
            control: "text",
        },
        value: {
            description: "Displayed metric value.",
            control: "text",
        },
    },
};

export function Countries(args) {
    return <KpiCard title={args.title} value={args.value} />;
}

Countries.args = {
    title: "Countries",
    value: "194",
};

export function Population(args) {
    return <KpiCard title={args.title} value={args.value} />;
}

Population.args = {
    title: "Total population",
    value: "8,062,512,112",
};
