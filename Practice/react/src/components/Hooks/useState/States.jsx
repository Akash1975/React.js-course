
import { useEffect, useState } from 'react';

const States = () => {

    const [value, setValue] = useState(0);

    const handleValue = () => {
        setValue(() => value + 1);
    };

    return (
        <>
            <div className='items-center'>
                <h1 className='ml-92 mt-15 mb-10 text-3xl'>{value}</h1>
                <button onClick={handleValue}
                    className='bg-blue-800 rounded-xl w-[120px] h-[30px] ml-80 items-center cursor-pointer'>Increment</button>
            </div>
        </>
    );
};

export default States;
