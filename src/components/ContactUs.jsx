function Contact() {
    return (
        <section className="contact">
            <h2>Contact Us</h2>

            <form className="contact-form">
                <input type="text" placeholder="Enter Name" />

                <input type="email" placeholder="Enter Email" />

                <textarea rows="5" placeholder="Enter Message"></textarea>

                <button type="submit" className="btn">
                    Send Message
                </button>
            </form>
        </section>
    );
}

export default Contact;