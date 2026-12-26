import Spinner from "./Spinner";

export default {
    title: "Atoms/Spinner",
    component: Spinner,
    argTypes: {
        size: {
            description: "Spinner size: sm or md.",
            control: "select",
            options: ["sm", "md"],
        },
    },
};

export function Medium(args) {
    return <Spinner size={args.size} />;
}

Medium.args = {
    size: "md",
};

export function Small(args) {
    return <Spinner size={args.size} />;
}

Small.args = {
    size: "sm",
};
