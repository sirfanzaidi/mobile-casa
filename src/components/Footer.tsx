import Image from 'next/image';
import Link from 'next/link';
import type { FooterSection, PaymentMethod } from '@/types';

const footerSections: FooterSection[] = [
  {
    title: 'Information',
    links: [
      { text: 'About us', href: '/about2' },
      { text: 'Delivery & Returns', href: '/delivery' },
      { text: 'Privacy Policy', href: '/privacy' },
      { text: 'Modern Slavery Policy', href: '/modern-slavery-policy' },
    ],
  },
  {
    title: 'Terms & Conditions',
    links: [
      { text: 'Accessories', href: '/accessories-terms' },
      { text: 'PAYG SIMs', href: '/sims-terms' },
    ],
  },
  {
    title: 'Account',
    links: [
      { text: 'Activate your account', href: '/login/request-a-login/existing' },
      { text: 'Contact us', href: '/contact' },
    ],
  },
];

const paymentMethods: PaymentMethod[] = [
  { image: '/images/WP_ECMC.gif', alt: 'Mastercard' },
  { image: '/images/WP_JCB.gif', alt: 'JCB' },
  { image: '/images/WP_MAESTRO.gif', alt: 'Maestro' },
  { image: '/images/WP_VISA_DELTA.gif', alt: 'Visa Debit' },
];

export function Footer() {
  return (
    <footer className="mt-[60px] py-10 bg-[rgb(241,241,241)] text-[rgb(33,37,41)] text-base leading-6">
      <div className="max-w-[1140px] mx-auto px-[15px]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="text-lg font-bold mb-4 uppercase">{section.title}</h3>
              <nav>
                {section.links.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="block mb-2 text-[rgb(33,37,41)] no-underline transition-colors duration-300 hover:text-[rgb(0,147,208)] hover:underline"
                  >
                    {link.text}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <div className="flex items-center gap-3 flex-wrap">
            {paymentMethods.map((method) => (
              <div key={method.alt} className="h-10 relative">
                <Image
                  src={method.image}
                  alt={method.alt}
                  width={60}
                  height={40}
                  className="h-10 w-auto"
                />
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Image
              src="/images/poweredByWorldPay.gif"
              alt="Powered by WorldPay"
              width={120}
              height={33}
              className="h-[33px] w-auto"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
