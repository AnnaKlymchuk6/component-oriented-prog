import Badge from "./Badge";

export default {
    title: "Atoms/Badge",
    component: Badge,
    argTypes: {
        variant: {
            description: "Badge style: neutral, success, or danger.",
            control: "select",
            options: ["neutral", "success", "danger"],
        },
        children: {
            description: "Badge text.",
            control: "text",
        },
    },
};

export function Neutral(args) {
    return <Badge variant={args.variant}>{args.children}</Badge>;
}

Neutral.args = {
    variant: "neutral",
    children: "Neutral",
};

export function Success(args) {
    return <Badge variant={args.variant}>{args.children}</Badge>;
}

Success.args = {
    variant: "success",
    children: "Loaded",
};

export function Danger(args) {
    return <Badge variant={args.variant}>{args.children}</Badge>;
}

Danger.args = {
    variant: "danger",
    children: "Error",
};
