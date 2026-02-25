const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-6 py-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-primary">FoodHub</h2>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              Discover the best restaurants near you. Order fresh meals from
              multiple vendors and enjoy fast delivery at your doorstep.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">
                About Us
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Careers
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Blog
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Contact
              </li>
            </ul>
          </div>

          {/* For Providers */}
          <div>
            <h3 className="text-lg font-semibold mb-4">For Providers</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">
                Partner with Us
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Restaurants
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Business Support
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                FAQs
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="hover:text-primary transition-colors cursor-pointer">
                Help Center
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Terms & Conditions
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Privacy Policy
              </li>
              <li className="hover:text-primary transition-colors cursor-pointer">
                Refund Policy
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} FoodHub. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <span className="hover:text-primary cursor-pointer transition-colors">
              Facebook
            </span>
            <span className="hover:text-primary cursor-pointer transition-colors">
              Instagram
            </span>
            <span className="hover:text-primary cursor-pointer transition-colors">
              Twitter
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
