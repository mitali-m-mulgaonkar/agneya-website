import { FaArrowRight, FaFacebook, FaLinkedin, FaPhoneAlt, FaTwitter, FaYoutube } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";

export default function Footer() {
    return (
        <div class="container-fluid bg-dark text-body footer mt-5 pt-5 px-0 wow fadeIn" data-wow-delay="0.1s">
        <div class="container py-5">
            <div class="row g-5">
                <div class="col-lg-5 col-md-6">
                    <h3 class="text-light mb-4">Address</h3>
                    <p class="mb-2"><FaLocationDot class="primaryColor me-2"/>Office no-4, Commerce Avenue, Paud Raod, Kothrud, Pune-411038</p>
                    <p class="mb-2"><FaPhoneAlt class="primaryColor me-2"/>+91 345 67890</p>
                    <p class="mb-2"><MdEmail class="primaryColor me-2"/>info@agneyagroup.in</p>
                    <div class="d-flex pt-2">
                        <a class="btn btn-square btn-outline-body me-1" href=""><FaTwitter className="primaryColor"/></a>
                        <a class="btn btn-square btn-outline-body me-1" href=""><FaFacebook className="primaryColor"/></a>
                        <a class="btn btn-square btn-outline-body me-1" href=""><FaYoutube className="primaryColor"/></a>
                        <a class="btn btn-square btn-outline-body me-0" href=""><FaLinkedin className="primaryColor"/></a>
                    </div>
                </div>
                <div class="col-lg-4 col-md-6">
                    <h3 class="text-light mb-4">Services</h3>
                    <a class="btn btn-link" href="">Architecture</a>
                    <a class="btn btn-link" href="">3D Animation</a>
                    <a class="btn btn-link" href="">House Planning</a>
                    <a class="btn btn-link" href="">Interior Design</a>
                    <a class="btn btn-link" href="">Construction</a>
                </div>
                <div class="col-lg-3 col-md-6">
                    <h3 class="text-light mb-4">Quick Links</h3>
                    <a class="btn btn-link" href="">About Us</a>
                    <a class="btn btn-link" href="">Services</a>
                    <a class="btn btn-link" href="">Projects</a>
                    <a class="btn btn-link" href="">Contact Us</a>
                </div>
             
            </div>
        </div>
        <div class="container-fluid copyright">
            <div class="container">
                <div class="row" style={{color: '#777777'}}>
                    <div class="col-md-6 text-center text-md-start mb-3 mb-md-0">
                        &copy; <a href="#">Agneya Group</a>, All Right Reserved.
                    </div>
                  
                </div>
            </div>
        </div>
    </div>
    )
}