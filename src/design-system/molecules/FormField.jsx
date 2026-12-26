import "./FormField.css";

function FormField(props) {
    return (
        <label className="ds-form-field" htmlFor={props.htmlFor}>
            <span className="ds-form-field-label">{props.label}</span>
            {props.children}
        </label>
    );
}

export default FormField;
