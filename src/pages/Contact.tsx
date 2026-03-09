function Contact() {
  return (
    <div className="page-container center-page">
      <h1>Contact</h1>
      <form className="w-50 mx-auto mt-3">
        <input type="text" className="form-control mb-2" placeholder="Name" />
        <input type="email" className="form-control mb-2" placeholder="Email" />
        <textarea className="form-control mb-2" rows={3} placeholder="Message"></textarea>
        <button type="submit" className="btn btn-primary w-100">Send</button>
      </form>
    </div>
  );
}

export default Contact;