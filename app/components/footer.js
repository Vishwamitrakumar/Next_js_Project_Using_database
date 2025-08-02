export default function Page() {


  return (
 <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container ms-3">
        <div className="row ">
          
          <div className="col-md-4 ">
            <h5>About Us</h5>
            <p>
              We are a company dedicated to providing excellent service and quality products.
            </p>
          </div>

        
          <div className="col-md-4">
            <h5>Contact</h5>
            <ul className="list-unstyled">
              <li>Email: info@CnELindia.com</li>
              <li>Phone: +123 456 7890</li>
              <li>Address: Sector 16</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="col-md-4">
            <h5>Follow Us</h5>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light">Facebook</a></li>
              <li><a href="#" className="text-light">Twitter</a></li>
              <li><a href="#" className="text-light">Instagram</a></li>
            </ul>
          </div>

        </div>
      </div>
    </footer>
  );
}