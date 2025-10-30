import React, { useContext } from 'react';
import { AuthContext } from '../../Firebase/Context/AuthContext';

const Home = () => {

    const info = useContext(AuthContext);
    console.log(info)

    return (
        <div>
            This is home
        </div>
    );
};

export default Home;