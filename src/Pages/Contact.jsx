export const Contact = () => {
  const handleFormSubmit = (formData) => {
    console.log(formData.entries());
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);
  };
  return (
    <section className="section-contact">
      <h2 className="container-title">Contact Us</h2>
      <div className="contact-wrapper container">
        <form action={handleFormSubmit}>
          <input className="form-control" type="text" autoComplete="false" placeholder=" Enter Your Name" name="username" required />
          <input className="form-control" type="email" autoComplete="false" placeholder=" Enter Your Email" name="email" required />
          <textarea className="form-control" rows="10" placeholder=" Enter Your Message" name="message" required autoComplete="off"></textarea>
          <button type="submit" value="send">Send</button>
        </form>
      </div>
    </section>
  )
}