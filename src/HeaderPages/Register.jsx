import { Link } from "react-router-dom"
export default function Register() {
    return (
        <div className="register-page">
            <form className="register-elements">
                <div className="input-fields">
                    <input type="text" placeholder="User Name" className="input-field-content"></input>
                    <input type="email" placeholder="Email" className="input-field-content"></input>
                    <input type="password" placeholder="Password" className="input-field-content"></input>
                    <input type="password" placeholder="Confirm Password" className="input-field-content"></input>
                </div>
                <div className="verify-div">
                    <input type="checkbox" id="verifyHuman" required />
                    <label htmlFor="verifyHuman" className="verify-content"><span>Verify you are human</span></label>
                </div>
                <button type="submit" className="register-button">
                     <Link to="/Home" className="home-page-navigation">Register</Link></button>

                <div className="sign-in">
                    <p>Have you an account?</p>
                    <p>
                        <Link to="/LoginPage" className="sign-in-link">Login</Link>
                    </p>
                </div>
                <div>
                    <p>Or you login with,</p>
                    <div className="login-links">
                        <img src="https://img.icons8.com/?size=100&id=118466&format=png&color=1A1A1A" alt="Facebook logo" className="facebook-link" height="30px" width="20%"></img>
                        <img src="https://img.icons8.com/?size=100&id=17935&format=png&color=1A1A1A" alt="Google logo" className="google-link" height="30px" width="20%"></img>

                    </div>
                </div>


            </form>
        </div>
    )
}