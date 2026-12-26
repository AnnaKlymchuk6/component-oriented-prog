import Button from "./Button";

export default {
    title: "Atoms/Button",
    component: Button,
    argTypes: {
        variant: {
            description: "Visual style: primary, secondary, or danger.",
            control: "select",
            options: ["primary", "secondary", "danger"],
        },
        size: {
            description: "Button size: sm or md.",
            control: "select",
            options: ["sm", "md"],
        },
        disabled: {
            description: "Disables the button.",
            control: "boolean",
        },
        type: {
            description: "HTML button type: button or submit.",
            control: "select",
            options: ["button", "submit"],
        },
        children: {
            description: "Button label.",
            control: "text",
        },
        onClick: {
            description: "Called when the button is clicked.",
            control: false,
        },
    },
};

export function Primary(args) {
    return (
        <Button
            variant={args.variant}
            size={args.size}
            disabled={args.disabled}
            type={args.type}
            onClick={args.onClick}
        >
            {args.children}
        </Button>
    );
}

Primary.args = {
    variant: "primary",
    size: "md",
    disabled: false,
    type: "button",
    children: "Primary",
};

export function Secondary(args) {
    return (
        <Button
            variant={args.variant}
            size={args.size}
            disabled={args.disabled}
            type={args.type}
            onClick={args.onClick}
        >
            {args.children}
        </Button>
    );
}

Secondary.args = {
    variant: "secondary",
    size: "md",
    disabled: false,
    type: "button",
    children: "Secondary",
};

export function Danger(args) {
    return (
        <Button
            variant={args.variant}
            size={args.size}
            disabled={args.disabled}
            type={args.type}
            onClick={args.onClick}
        >
            {args.children}
        </Button>
    );
}

Danger.args = {
    variant: "danger",
    size: "md",
    disabled: false,
    type: "button",
    children: "Danger",
};

export function Small(args) {
    return (
        <Button
            variant={args.variant}
            size={args.size}
            disabled={args.disabled}
            type={args.type}
            onClick={args.onClick}
        >
            {args.children}
        </Button>
    );
}

Small.args = {
    variant: "primary",
    size: "sm",
    disabled: false,
    type: "button",
    children: "Small",
};

export function Disabled(args) {
    return (
        <Button
            variant={args.variant}
            size={args.size}
            disabled={args.disabled}
            type={args.type}
            onClick={args.onClick}
        >
            {args.children}
        </Button>
    );
}

Disabled.args = {
    variant: "primary",
    size: "md",
    disabled: true,
    type: "button",
    children: "Disabled",
};
