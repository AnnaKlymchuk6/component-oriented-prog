import { useState } from "react";
import FormField from "./FormField";
import Input from "../atoms/Input";
import Select from "../atoms/Select";

function FormFieldInputExample(props) {
    const [value, setValue] = useState("");

    function handleChange(event) {
        setValue(event.target.value);
    }

    return (
        <FormField label={props.label} htmlFor={props.htmlFor}>
            <Input
                id={props.htmlFor}
                placeholder="Search by name"
                value={value}
                onChange={handleChange}
            />
        </FormField>
    );
}

function FormFieldSelectExample(props) {
    const [value, setValue] = useState("all");

    function handleChange(event) {
        setValue(event.target.value);
    }

    return (
        <FormField label={props.label} htmlFor={props.htmlFor}>
            <Select
                id={props.htmlFor}
                value={value}
                onChange={handleChange}
                options={[
                    { value: "all", label: "All regions" },
                    { value: "europe", label: "Europe" },
                    { value: "asia", label: "Asia" },
                ]}
            />
        </FormField>
    );
}

export default {
    title: "Molecules/FormField",
    component: FormField,
    argTypes: {
        label: {
            description: "Text shown above the field.",
            control: "text",
        },
        htmlFor: {
            description: "Id of the control this label belongs to.",
            control: "text",
        },
        children: {
            description: "The input or select inside the field.",
            control: false,
        },
    },
};

export function WithInput(args) {
    return (
        <FormFieldInputExample
            label={args.label}
            htmlFor={args.htmlFor}
        />
    );
}

WithInput.args = {
    label: "Country name",
    htmlFor: "field-name",
};

export function WithSelect(args) {
    return (
        <FormFieldSelectExample
            label={args.label}
            htmlFor={args.htmlFor}
        />
    );
}

WithSelect.args = {
    label: "Region",
    htmlFor: "field-region",
};
