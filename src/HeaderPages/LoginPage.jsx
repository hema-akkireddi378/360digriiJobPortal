// import { Link } from "react-router-dom";

// export default function Login() {
//     return (
//         <div className="login-page">
//             <form className="register-elements">
//                 <div className="input-fields">
//                     <input type="email" placeholder="Email" className="input-field-content"></input>
//                     <input type="password" placeholder="Password" className="input-field-content"></input>
//                 </div>
//                 <div className="forgot-password">
//                     <p className="forgot-password-link">Forgot Password</p>
//                 </div>
//                 <div className="login-button">
//                     <button type="submit" className="login-button-link">
//                         <Link to="/Home" className="home-page-navigation">Login</Link>
//                     </button>
//                 </div>
//                 <div className="social-media">
//                     <p>Or you login with,</p>
//                     <div className="login-links">
//                         <img src="https://img.icons8.com/?size=100&id=118466&format=png&color=1A1A1A" alt="Facebook logo" className="facebook-link" height="30px" width="20%"></img>
//                         <img src="https://img.icons8.com/?size=100&id=17935&format=png&color=1A1A1A" alt="Google logo" className="google-link" height="30px" width="20%"></img>

//                     </div>
//                 </div>

//             </form>
//         </div>
//     )
// }
import { Link } from "react-router-dom";


export default function Login() {
    return (
        <div className="login-container">
            <form className="login-form">
                <h2 className="login-title">Login</h2>

                <input type="email" placeholder="Email" className="login-input" />
                <input type="password" placeholder="Password" className="login-input" />

                <p className="forgot-password">Forgot Password?</p>

     

                <button type="submit" className="login-btn">
                    <Link to="/Home" className="login-link">Login</Link>
                </button>

                <div className="login-or">or login with</div>

                <div className="login-social">
                    <img src="https://img.icons8.com/?size=100&id=118466&format=png&color=000000"
                         alt="Facebook"
                         className="social-icon" />
                    <img src="https://img.icons8.com/?size=100&id=17935&format=png&color=000000"
                         alt="Google"
                         className="social-icon" />
                </div>
            </form>
        </div>
    );
}
