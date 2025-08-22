import { Link } from "react-router-dom";

export default function Header() {
    return(
        <nav class="navbar navbar-expand-lg navbar-light sticky-top py-lg-0 px-lg-5 wow fadeIn" data-wow-delay="0.1s">
        <a href="index.html" class="navbar-brand ms-4 ms-lg-0">
            <h1 class="text-primary m-0">
                <img className="me-3" src="/images/icons/logo.png" alt="Icon"/>
            </h1>
        </a>
        <button type="button" class="navbar-toggler me-4" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarCollapse">
            <div class="navbar-nav ms-auto p-4 p-lg-0">
                <Link to="/" class="nav-item nav-link active">Home</Link>
                <a href="index.html" class="nav-item nav-link active">Home</a>
                <div class="nav-item dropdown">
                    <a href="about.html" class="nav-link dropdown-toggle" data-bs-toggle="dropdown">About</a>
                    <div class="dropdown-menu border-0 m-0">
                        <a href="about.html" class="dropdown-item">Agneya Group</a>
                        <a href="#" class="dropdown-item">Team</a>
                    </div>
                </div>
                <a href="service.html" class="nav-item nav-link">Services</a>\
                <a href="project.html" class="nav-item nav-link">Projects</a>
               
                <a href="contact.html" class="nav-item nav-link">Contact</a>
            </div>
        </div>
        </nav>
    )

}