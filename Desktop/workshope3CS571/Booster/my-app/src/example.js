import React, { useState, useLayoutEffect } from 'react';
import ReactDOM from 'react-dom';

const Random = () => {
    const [value, setValue] = useState(0);

    useLayoutEffect(() => {
        if (value === 0) {
            setValue(10 + Math.random() * 100);
        }
    }, [value]);

    console.log('render', value);

    return (
        <div onClick={() => setValue(0)}>
            value: {value}
        </div>
    );
};

ReactDOM.render(
    <Random />,
    document.querySelector('#root')
);