import { Button, Card } from "../design-system";

function Counter(props) {
    function decrease() {
        if (props.count <= props.min) {
            return;
        }

        let next = props.count - props.step;

        if (next < props.min) {
            next = props.min;
        }

        props.onChange(next);
    }

    function increase() {
        if (props.count >= props.max) {
            return;
        }

        let next = props.count + props.step;

        if (next > props.max) {
            next = props.max;
        }

        props.onChange(next);
    }

    function reset() {
        if (props.initialValue > props.max) {
            props.onChange(props.max);
        } else {
            props.onChange(props.initialValue);
        }
    }

    return (
        <Card>
            <h3 className="widget-title">{props.title}</h3>
            <p className="widget-value">{props.count}</p>

            <div className="counter-buttons">
                <Button onClick={decrease} disabled={props.count <= props.min}>
                    -{props.step}
                </Button>

                <Button onClick={reset}>
                    Reset
                </Button>

                <Button onClick={increase} disabled={props.count >= props.max}>
                    +{props.step}
                </Button>
            </div>
        </Card>
    );
}

export default Counter;
