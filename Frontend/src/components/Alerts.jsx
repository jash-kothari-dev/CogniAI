import "./Alerts.css";
import { useContext } from "react";
import { MyContext } from "../context/MyContext";
import Alert from '@mui/material/Alert';

function Alerts() {
    const {errorMessage, setErrorMessage, successMessage, setSuccessMessage} = useContext(MyContext);

    // resets the error msg state variable when the error alert is closed
    const closeErrorAlert = () => {
        setErrorMessage("");
    }
    // resets the success msg state variable when the success alert is closed
    const closeSuccessAlert = () => {
        setSuccessMessage("");
    }

    return (
        <div className="alerts">
            {errorMessage && (
                <Alert severity="error" onClose={() => closeErrorAlert()}>
                    {errorMessage}
                </Alert>
            )}

            {successMessage && (
                <Alert severity="success" onClose={() => closeSuccessAlert()}>
                    {successMessage}
                </Alert>
            )}
        </div>
    );
}

export default Alerts;