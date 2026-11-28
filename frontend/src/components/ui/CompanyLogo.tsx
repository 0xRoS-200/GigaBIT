import { useState } from 'react';

// Domains of well-known companies. A company in this table gets its real logo (the site's own icon, via
// Google's favicon service); any other name, such as one invented by the generator, gets a lettered badge.
const DOMAINS: Record<string, string> = {
  google: 'google.com', alphabet: 'google.com', amazon: 'amazon.com', aws: 'aws.amazon.com', microsoft: 'microsoft.com',
  meta: 'meta.com', facebook: 'meta.com', apple: 'apple.com', netflix: 'netflix.com', uber: 'uber.com',
  adobe: 'adobe.com', oracle: 'oracle.com', salesforce: 'salesforce.com', atlassian: 'atlassian.com',
  linkedin: 'linkedin.com', twitter: 'x.com', x: 'x.com', airbnb: 'airbnb.com', stripe: 'stripe.com',
  nvidia: 'nvidia.com', intel: 'intel.com', ibm: 'ibm.com', cisco: 'cisco.com', paypal: 'paypal.com',
  flipkart: 'flipkart.com', swiggy: 'swiggy.com', zomato: 'zomato.com', paytm: 'paytm.com', phonepe: 'phonepe.com',
  razorpay: 'razorpay.com', cred: 'cred.club', tcs: 'tcs.com', infosys: 'infosys.com', wipro: 'wipro.com',
  accenture: 'accenture.com', walmart: 'walmart.com', bloomberg: 'bloomberg.com', spotify: 'spotify.com',
  snap: 'snap.com', dropbox: 'dropbox.com', intuit: 'intuit.com', samsung: 'samsung.com', tesla: 'tesla.com',
  goldmansachs: 'goldmansachs.com', jpmorgan: 'jpmorgan.com', morganstanley: 'morganstanley.com',
  shopify: 'shopify.com', slack: 'slack.com', zoom: 'zoom.us', vmware: 'vmware.com', qualcomm: 'qualcomm.com',
  cognizant: 'cognizant.com', capgemini: 'capgemini.com', deloitte: 'deloitte.com', ola: 'olacabs.com',
};

const key = (name: string) => name.toLowerCase().replace(/\b(inc|llc|ltd|corp|corporation|limited)\b\.?/g, '').replace(/[^a-z0-9]/g, '');

export function companyDomain(name: string): string | undefined {
  return DOMAINS[key(name)];
}

const HUES = [18, 28, 38, 200, 260, 330];
const hueFor = (name: string) => HUES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % HUES.length];

export function CompanyLogo({ name, size = 16 }: { name: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  const domain = companyDomain(name);
  const box = { width: size, height: size };

  if (domain && !failed) {
    return (
      <img
        src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="rounded-[3px] object-contain shrink-0"
        style={box}
      />
    );
  }
  return (
    <span
      aria-hidden
      className="inline-flex items-center justify-center rounded-[3px] font-bold text-white shrink-0 leading-none"
      style={{ ...box, fontSize: Math.round(size * 0.62), background: `hsl(${hueFor(name)} 70% 45%)` }}
    >
      {name.trim().charAt(0).toUpperCase() || '?'}
    </span>
  );
}

// A company name with its small logo in front of it.
export function CompanyBadge({ name, size = 14, className = '' }: { name: string; size?: number; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <CompanyLogo name={name} size={size} />
      <span>{name}</span>
    </span>
  );
}
