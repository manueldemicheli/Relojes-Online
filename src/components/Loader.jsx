import  react from 'react';
import { Spinner } from 'react-bootstrap';

const Loader = () => {
    return (

        <div style={{width: "100%", height: "85vh", display: "flex", justifyContent: "center", flexDirection: "column", alignItems: "center"}}>

        <Spinner animation= "grow" variant="dark"/>
            
        </div>

    )
}   

export default Loader;

