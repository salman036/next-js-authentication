"use client"
import React, {memo} from 'react'

const Child = ({ handleLearning}) => {
    console.log("Child rendered");
    return <button onClick={handleLearning}>Click Me</button>;
}

export default memo(Child);
