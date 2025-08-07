import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
export default function Footer() {
    const loc = useLocation();

    switch (loc.pathname) {

        case "/":
            return (
                <div className="bottomFooter">
                    <li className="footer-bottom-2">Copyright &copy; 2025</li>
                    <li className="footer-bottom-2">|</li>
                    <li className="footer-bottom-2">
                        <Link to="Terms" className="bottomFooter-links">Terms</Link>
                    </li>
                    <li className="footer-bottom-2">|</li>
                    <li className="footer-bottom-2">
                        <Link to="PrivacyPolicy" className="bottomFooter-links">Privacy</Link>
                    </li>
                </div>
            )
            break;
        case "/Terms":
            return (
                <div className="bottomFooter">
                    <li className="footer-bottom-2">Copyright &copy; 2025</li>
                    <li className="footer-bottom-2">|</li>
                    <li className="footer-bottom-2">
                        <Link to="PrivacyPolicy" className="bottomFooter-links">Privacy</Link>
                    </li>
                </div>
            );
            break;
        case "/PrivacyPolicy":
            return (
                <div className="bottomFooter">
                    <li className="footer-bottom-2">Copyright &copy; 2025</li>
                    <li className="footer-bottom-2">|</li>
                    <li className="footer-bottom-2">
                        <Link to="Terms" className="bottomFooter-links">Terms</Link>
                    </li>
                </div>
            );
            break;
        case "/Register":
            return (
                <div className="bottomFooter">
                    <li className="footer-bottom-2">Copyright &copy; 2025</li>
                    <li className="footer-bottom-2">|</li>
                    <li className="footer-bottom-2">
                        <Link to="Terms" className="bottomFooter-links">Terms</Link>
                    </li>
                    <li className="footer-bottom-2">|</li>
                    <li className="footer-bottom-2">
                        <Link to="PrivacyPolicy" className="bottomFooter-links">Privacy</Link>
                    </li>
                </div>
            )
            break;
        case "/LoginPage":
            return (
                <div className="bottomFooter">
                    <li className="footer-bottom-2">Copyright &copy; 2025</li>
                    <li className="footer-bottom-2">|</li>
                    <li className="footer-bottom-2">
                        <Link to="Terms" className="bottomFooter-links">Terms</Link>
                    </li>
                    <li className="footer-bottom-2">|</li>
                    <li className="footer-bottom-2">
                        <Link to="PrivacyPolicy" className="bottomFooter-links">Privacy</Link>
                    </li>
                </div>
            )
            break;
        default:
            return (
                <div>
                    <footer className="footer">
                        <div className="footer-section">
                            <h4>Quick Links</h4>
                            <ul>
                                <li><Link to="/Jobs">Jobs</Link></li>
                                <li><Link to="/AppliedJobs">Applied Jobs</Link></li>
                                <li><Link to="/profile">My Profile</Link></li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4>Help & Support</h4>
                            <ul>
                                <li><Link to="/faq">FAQs</Link></li>
                                <li><Link to="/ContactUs">Contact Us</Link></li>
                                <li><Link to="/Support">Support Center</Link></li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4>Messaging</h4>
                            <ul>
                                <li><Link to="/messages">Messages</Link></li>
                                <li><Link to="/notifications">Notifications</Link></li>
                            </ul>
                        </div>

                        <div className="footer-section">
                            <h4>360 Digrii</h4>
                            <p>Empowering Careers. Shaping Futures.</p>
                            <p>© {new Date().getFullYear()} 360 Digrii. All rights reserved.</p>
                        </div>
                    </footer>

                </div>
            )
    }
}

