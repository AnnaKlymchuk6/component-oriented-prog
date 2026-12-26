import Card from "./Card";

export default {
    title: "Atoms/Card",
    component: Card,
    argTypes: {
        padding: {
            description: "Inner padding: sm or md.",
            control: "select",
            options: ["sm", "md"],
        },
        children: {
            description: "Content inside the card.",
            control: "text",
        },
    },
};

export function Medium(args) {
    return <Card padding={args.padding}>{args.children}</Card>;
}

Medium.args = {
    padding: "md",
    children: "Card with medium padding",
};

export function Small(args) {
    return <Card padding={args.padding}>{args.children}</Card>;
}

Small.args = {
    padding: "sm",
    children: "Card with small padding",
};

export function DarkTheme(args) {
    return (
        <div className="dark-theme">
            <Card padding={args.padding}>{args.children}</Card>
        </div>
    );
}

DarkTheme.args = {
    padding: "md",
    children: "Card in the dark theme",
};
