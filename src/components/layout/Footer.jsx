export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-content">
                    <div className="logo-text">M.NÓBREGA</div>
                    <div className="socials">
                        <a href="#">LinkedIn</a>
                        <a href="#">Instagram</a>
                    </div>
                </div>
                <p className="copyright">© {new Date().getFullYear()} Matheus Nóbrega. Todos os direitos reservados.</p>
            </div>
        </footer>
    );
}
