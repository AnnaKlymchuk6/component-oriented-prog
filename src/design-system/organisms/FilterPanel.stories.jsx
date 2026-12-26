import { useState } from "react";
import FilterPanel from "./FilterPanel";
import FormField from "../molecules/FormField";
import Input from "../atoms/Input";
import Select from "../atoms/Select";

function FilterPanelExample(props) {
    const [name, setName] = useState("");
    const [region, setRegion] = useState("all");

    function handleNameChange(event) {
        setName(event.target.value);
    }

    function handleRegionChange(event) {
        setRegion(event.target.value);
    }

    function handleReset() {
        setName("");
        setRegion("all");

        if (props.onReset) {
            props.onReset();
        }
    }

    let onReset = null;

    if (props.withReset) {
        onReset = handleReset;
    }

    return (
        <FilterPanel
            title={props.title}
            onReset={onReset}
            resetLabel={props.resetLabel}
        >
            <FormField label="Country name" htmlFor="filter-name">
                <Input
                    id="filter-name"
                    placeholder="Search by name"
                    value={name}
                    onChange={handleNameChange}
                />
            </FormField>
            <FormField label="Region" htmlFor="filter-region">
                <Select
                    id="filter-region"
                    value={region}
                    onChange={handleRegionChange}
                    options={[
                        { value: "all", label: "All regions" },
                        { value: "europe", label: "Europe" },
                        { value: "asia", label: "Asia" },
                    ]}
                />
            </FormField>
        </FilterPanel>
    );
}

export default {
    title: "Organisms/FilterPanel",
    component: FilterPanel,
    argTypes: {
        title: {
            description: "Heading of the filter panel.",
            control: "text",
        },
        children: {
            description: "Filter fields placed inside the panel.",
            control: false,
        },
        resetLabel: {
            description: "Text of the reset button.",
            control: "text",
        },
        onReset: {
            description: "If set, the panel shows a reset button and calls this function.",
            control: false,
        },
    },
};

export function Default(args) {
    return (
        <FilterPanelExample
            title={args.title}
            resetLabel={args.resetLabel}
        />
    );
}

Default.args = {
    title: "Filters",
    resetLabel: "Reset",
};

export function WithReset(args) {
    return (
        <FilterPanelExample
            title={args.title}
            resetLabel={args.resetLabel}
            withReset={true}
        />
    );
}

WithReset.args = {
    title: "Filters",
    resetLabel: "Reset",
};
