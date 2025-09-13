import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function TermsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold md:text-5xl">Terms of Service</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          Last updated: [Insert Date]
        </p>
      </div>
      <div className="max-w-4xl mx-auto space-y-8">
        <p>Welcome to Lambo Global Migration Services (“we,” “our,” or “us”). These Terms of Service (“Terms”) govern your access to and use of our website, educational resources, document assistance, and referral services. By using our services, you agree to these Terms in full. If you do not agree, please discontinue use immediately.</p>
        
        <Card>
          <CardHeader><CardTitle>1. Services Provided</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            <p>We provide:</p>
            <ul className="list-disc pl-6 space-y-1 text-muted-foreground">
                <li>Educational resources (guides, toolkits, FAQs).</li>
                <li>Document assistance (form completion support, document preparation guidance, and review).</li>
                <li>Referral services (connecting clients to trusted attorneys or accredited representatives).</li>
            </ul>
            <p className="font-bold">⚠️ Important: We do not provide legal representation or legal advice. Only licensed attorneys or accredited representatives may do so.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>2. Account Registration & Use</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-muted-foreground">
            <ul className="list-disc pl-6 space-y-1">
                <li>You may be required to create an account to access certain services.</li>
                <li>You agree to provide accurate and complete information during registration.</li>
                <li>You are responsible for maintaining the confidentiality of your login details.</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>3. Subscription & Payment</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-muted-foreground">
            <ul className="list-disc pl-6 space-y-1">
                <li>Fees for our services are listed on our website and may be updated at any time.</li>
                <li>Payments must be made in full before services are provided.</li>
                <li>Subscriptions, when applicable, grant access to specific services as described in the pricing plan.</li>
            </ul>
          </CardContent>
        </Card>

         <Card>
          <CardHeader><CardTitle>4. Non-Transferability & Account Sharing</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-muted-foreground">
            <ul className="list-disc pl-6 space-y-1">
                <li>All accounts, memberships, and subscriptions are for individual use only.</li>
                <li>Sharing, selling, or transferring accounts is strictly prohibited.</li>
                <li>We reserve the right to monitor account activity (logins, IP addresses, device use).</li>
                <li>Each account may only maintain one active session at a time.</li>
                <li>Violation of this policy may result in suspension or termination without refund.</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>5. Refund Policy</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-muted-foreground">
            <ul className="list-disc pl-6 space-y-1">
                <li>Fees for services already rendered (document preparation, referrals, consultations) are non-refundable.</li>
                <li>Refunds may be considered only if services have not yet begun, at our sole discretion.</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>6. Intellectual Property</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-muted-foreground">
             <ul className="list-disc pl-6 space-y-1">
                <li>All materials, guides, videos, and resources on this site are the property of Lambo Global Migration Services.</li>
                <li>You may not copy, resell, or distribute our content without prior written consent.</li>
             </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>7. Limitation of Liability</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-muted-foreground">
            <ul className="list-disc pl-6 space-y-1">
                <li>We are not responsible for decisions made based on our educational resources or document assistance.</li>
                <li>We do not guarantee approval of applications submitted using our services.</li>
                <li>Our liability is limited to the amount you paid for the service in question.</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>8. Referrals to Attorneys or Accredited Representatives</CardTitle></CardHeader>
          <CardContent>
             <p className="text-muted-foreground">We may provide referrals to trusted professionals. We are not responsible for the outcome of services provided by third-party attorneys or agencies.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>9. Termination</CardTitle></CardHeader>
          <CardContent>
            <p className="text-muted-foreground">We may suspend or terminate your account if you violate these Terms, misuse services, or engage in fraud.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>10. Governing Law</CardTitle></CardHeader>
          <CardContent>
            <p className="text-muted-foreground">These Terms are governed by the laws of the State of [Insert Your State/Region], without regard to conflict of law principles.</p>
          </CardContent>
        </Card>

        <Card>
            <CardHeader><CardTitle>11. Contact Us</CardTitle></CardHeader>
            <CardContent>
                <p className="text-muted-foreground">For questions about these Terms, please contact us:</p>
                <ul className="list-none space-y-1 mt-2 text-muted-foreground">
                    <li>📧 Email: [Insert Email]</li>
                    <li>📞 Phone: [Insert Phone]</li>
                    <li>🏢 Address: [Insert Business Address]</li>
                </ul>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
