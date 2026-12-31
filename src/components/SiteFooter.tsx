import Link from "next/link";
import { cacheLife } from "next/cache";
import { Logo } from "./SiteHeader";

async function currentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

const company = [
  ["/about", "About Us"],
  ["/case-study", "Case Study"],
  ["/gallery", "Gallery"],
  ["/blog", "Blog"],
];
const products = [
  ["/highbay", "High Bay"],
  ["/flood", "Flood"],
  ["/explosion-proof", "Explosion-Proof"],
  ["/sports", "Sports / Stadium"],
  ["/street", "Parking / Street"],
  ["/office", "Office"],
];

export async function SiteFooter() {
  const year = await currentYear();
  return (
    <footer>
      <div className="wrap">
        <div className="grid g4">
          <div>
            <span className="flogo logo">
              <Logo />
            </span>
            <p>Your Professional Power Saving Partner</p>
          </div>
          <div>
            <h4>Company</h4>
            {company.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Products</h4>
            {products.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <div>
            <h4>Contact</h4>
            <a href="tel:+971525105986">+971 52 510 5986</a>
            <a href="mailto:info@cespledme.com">info@cespledme.com</a>
            <p>Warehouse No. 13, Industrial Area, Sharjah, UAE</p>
          </div>
        </div>
        <div className="copy">
          © {year} CESP Electrical Middle East FZC. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
