import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
export default function Header() {
    const loc = useLocation();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    useEffect(() => {
        const closeDropdown = (e) => {
            if (!e.target.closest('.profile-dropdown')) {
                setDropdownOpen(false);
            }
        };
        window.addEventListener('click', closeDropdown);
        return () => window.removeEventListener('click', closeDropdown);
    }, []);


    switch (loc.pathname) {

        case "/":
            return (
                <div className="landingpageHeader">
                    <div>
                        <h1>360 Digrii</h1>
                    </div>
                    <div className="header-elements">
                        <h4>
                            <Link to="/AboutUs" className="about-link">About 360</Link>
                        </h4>
                        <h4>
                            <Link to="/Register" className="register-link">Register</Link>
                        </h4>
                    </div>

                </div>
            )
            break;
        case "/Register":
            return (
                <div className="registerHeader">
                    <h1>
                        <Link to="/" className="header-links"> 360 digrii</Link>
                    </h1>
                </div>
            )
            break;
        case "/LoginPage":
            return (
                <div className="loginHeader">
                    <h1>
                        <Link to="/" className="header-links"> 360 digrii</Link>
                    </h1>
                </div>
            )
            break;
        case "/MyProfile":
            return (
                <div className="myProfileHeader">
                    <h1>360 digrii</h1>
                </div>
            )
            break;
        case "/AboutUs":
            return (
                <div className="aboutHeader">
                    <h1>
                        <Link to="/" className="header-links"> 360 digrii</Link>
                    </h1>
                </div>
            )
            break;
        case "/Terms":
            return (
                <div className="aboutHeader">
                    <h1>
                        <Link to="/" className="header-links"> 360 digrii</Link>
                    </h1>
                </div>
            )
            break;
        case "/PrivacyPolicy":
            return (
                <div className="aboutHeader">
                    <h1>
                        <Link to="/" className="header-links"> 360 digrii</Link>
                    </h1>
                </div>
            )
            break;
        case "/ContactUs":
            return(
                <div className="aboutHeader">
                    <h1>
                        <Link to="/Home" className="header-links"> 360 digrii</Link>
                    </h1>
                </div>
            )
        case "/Home":
            return (
                <div className="HomePageHeaders">
                    <h1 className="header-links">
                        360 Digrii
                    </h1>
                    <div className="home-page-navigation-links">
                        <h4><Link to="Jobs" className="home-page-links">Jobs</Link></h4>
                        <h4><Link to="AppliedJobs" className="home-page-links">Applied Jobs</Link></h4>
                        



                        <div className="profile-dropdown">
                            <img
                                src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIzLTAxL3JtNjA5LXNvbGlkaWNvbi13LTAwMi1wLnBuZw.png"
                                alt="Student Profile"
                                height="20"
                                width="20"
                                className="profile-image"
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                style={{ cursor: "pointer", borderRadius: "50%" }}
                            />
                            {dropdownOpen && (
                                <ul className="dropdown-menu">
                                    <li><Link to="/profile" className="profile-links">My Profile</Link></li>
                                    <li><Link to="/AppliedJobs" className="profile-links">Edit Profile</Link></li>
                                    <li><Link to="/ContactUs" className="profile-links">Contact us</Link></li>
                                    <li><Link to="/logout"className="profile-links">Logout</Link></li>
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            )
            break;
            case "MyProfile":
                return(
                    <div>

                    </div>
                )
        default:
            return (
                <div></div>
            );
    }
}