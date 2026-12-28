
import "../projects/navbar/style/footer.css";

export const Footer = () => {
    return (
        <>
            <footer className="footer">

                <div className="footer-container">

                    {/* Column 1 - About */}
                    <div className="footer-about">
                        <h2 className="footer-logo">Dhaigude Store</h2>

                        <p>
                            Welcome to Dhaigude EcomStore, your ultimate
                            destination for cutting-edge gadgets!
                        </p>

                        <div className="payment-methods">
                            <span>◈ PayPal</span>
                            <span>VISA</span>
                            <span>Mastercard</span>
                            <span>UPI</span>
                        </div>
                    </div>

                    {/* Column 2 - Shopping */}
                    <div className="footer-links">
                        <h3>SHOPPING</h3>
                        <a href="#">Computer Store</a>
                        <a href="#">Laptop Store</a>
                        <a href="#">Accessories</a>
                        <a href="#">Sales & Discount</a>
                    </div>

                    {/* Column 3 - Experience */}
                    <div className="footer-links">
                        <h3>Experience</h3>
                        <a href="#">Contact Us</a>
                        <a href="#">Payment Method</a>
                        <a href="#">Delivery</a>
                        <a href="#">Return and Exchange</a>
                    </div>

                    {/* Column 4 - Newsletter */}
                    <div className="footer-newsletter">
                        <h3>NEWSLETTER</h3>

                        <p>
                            Be the first to know about new arrivals,
                            sales & promos!
                        </p>

                        <form onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your Email"
                                required
                            />
                        </form>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="footer-bottom">
                    <p>Design and Code by Akash Technical</p>
                </div>

            </footer>
        </>
    );
};
