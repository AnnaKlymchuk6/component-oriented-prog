import { useState } from "react";
import Input from "./Input";

function InputExample(props) {
    let initialValue = "";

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
        <Input
            id={props.id}
            type={props.type}
            size={props.size}
            invalid={props.invalid}
            disabled={props.disabled}
            placeholder={props.placeholder}
            min={props.min}
            value={value}
            onChange={handleChange}
        />
    );
}

export default {
    title: "Atoms/Input",
    component: Input,
    argTypes: {
        id: {
            description: "Id of the input. Used with a form label.",
            control: "text",
        },
        type: {
            description: "HTML input type, for example text or number.",
            control: "select",
            options: ["text", "number"],
        },
        size: {
            description: "Input size: sm or md.",
            control: "select",
            options: ["sm", "md"],
        },
        value: {
            description: "Current input value.",
            control: "text",
        },
        placeholder: {
            description: "Placeholder shown when the input is empty.",
            control: "text",
        },
        min: {
            description: "Minimum value for a number input.",
            control: "text",
        },
        invalid: {
            description: "Shows the invalid border.",
            control: "boolean",
        },
        disabled: {
            description: "Disables the input.",
            control: "boolean",
        },
        onChange: {
            description: "Called when the value changes.",
            control: false,
        },
    },
};

export function Default(args) {
    return (
        <InputExample
            key={args.value}
            id={args.id}
            type={args.type}
            size={args.size}
            value={args.value}
            placeholder={args.placeholder}
            min={args.min}
            invalid={args.invalid}
            disabled={args.disabled}
            onChange={args.onChange}
        />
    );
}

Default.args = {
    id: "input-default",
    type: "text",
    size: "md",
    value: "",
    placeholder: "Country name",
    min: "",
    invalid: false,
    disabled: false,
};

export function Small(args) {
    return (
        <InputExample
            key={args.value}
            id={args.id}
            type={args.type}
            size={args.size}
            value={args.value}
            placeholder={args.placeholder}
            min={args.min}
            invalid={args.invalid}
            disabled={args.disabled}
            onChange={args.onChange}
        />
    );
}

Small.args = {
    id: "input-small",
    type: "text",
    size: "sm",
    value: "",
    placeholder: "Country name",
    min: "",
    invalid: false,
    disabled: false,
};

export function Invalid(args) {
    return (
        <InputExample
            key={args.value}
            id={args.id}
            type={args.type}
            size={args.size}
            value={args.value}
            placeholder={args.placeholder}
            min={args.min}
            invalid={args.invalid}
            disabled={args.disabled}
            onChange={args.onChange}
        />
    );
}

Invalid.args = {
    id: "input-invalid",
    type: "text",
    size: "md",
    value: "???",
    placeholder: "",
    min: "",
    invalid: true,
    disabled: false,
};

export function Disabled(args) {
    return (
        <InputExample
            key={args.value}
            id={args.id}
            type={args.type}
            size={args.size}
            value={args.value}
            placeholder={args.placeholder}
            min={args.min}
            invalid={args.invalid}
            disabled={args.disabled}
            onChange={args.onChange}
        />
    );
}

Disabled.args = {
    id: "input-disabled",
    type: "text",
    size: "md",
    value: "Ukraine",
    placeholder: "",
    min: "",
    invalid: false,
    disabled: true,
};
