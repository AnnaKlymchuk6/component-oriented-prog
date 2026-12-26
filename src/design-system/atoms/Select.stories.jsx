import { useState } from "react";
import Select from "./Select";

const regionOptions = [
    { value: "all", label: "All regions" },
    { value: "europe", label: "Europe" },
    { value: "asia", label: "Asia" },
    { value: "africa", label: "Africa" },
];

function SelectExample(props) {
    let initialValue = "all";

    if (props.value) {
        initialValue = props.value;
    }

    const [value, setValue] = useState(initialValue);

    function handleChange(event) {
        setValue(event.target.value);

        if (props.onChange) {
            props.onChange(event);
        }
    }

    return (
        <Select
            id={props.id}
            size={props.size}
            disabled={props.disabled}
            options={props.options}
            value={value}
            onChange={handleChange}
        />
    );
}

export default {
    title: "Atoms/Select",
    component: Select,
    argTypes: {
        id: {
            description: "Id of the select. Used with a form label.",
            control: "text",
        },
        size: {
            description: "Select size: sm or md.",
            control: "select",
            options: ["sm", "md"],
        },
        value: {
            description: "Currently selected option value.",
            control: "text",
        },
        options: {
            description: "List of options. Each option has value and label.",
            control: false,
        },
        disabled: {
            description: "Disables the select.",
            control: "boolean",
        },
        onChange: {
            description: "Called when the selected option changes.",
            control: false,
        },
    },
};

export function Default(args) {
    return (
        <SelectExample
            key={args.value}
            id={args.id}
            size={args.size}
            value={args.value}
            options={args.options}
            disabled={args.disabled}
            onChange={args.onChange}
        />
    );
}

Default.args = {
    id: "select-default",
    size: "md",
    value: "all",
    options: regionOptions,
    disabled: false,
};

export function Small(args) {
    return (
        <SelectExample
            key={args.value}
            id={args.id}
            size={args.size}
            value={args.value}
            options={args.options}
            disabled={args.disabled}
            onChange={args.onChange}
        />
    );
}

Small.args = {
    id: "select-small",
    size: "sm",
    value: "all",
    options: regionOptions,
    disabled: false,
};

export function Disabled(args) {
    return (
        <SelectExample
            key={args.value}
            id={args.id}
            size={args.size}
            value={args.value}
            options={args.options}
            disabled={args.disabled}
            onChange={args.onChange}
        />
    );
}

Disabled.args = {
    id: "select-disabled",
    size: "md",
    value: "all",
    options: regionOptions,
    disabled: true,
};
