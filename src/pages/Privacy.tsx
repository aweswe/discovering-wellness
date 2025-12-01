import SEO from "@/components/SEO";

const Privacy = () => {
    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl">
            <SEO
                title="Privacy Policy"
                description="Read our Privacy Policy to understand how we collect, use, and protect your personal information at Discovering Wellness."
            />
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 font-serif">Privacy Policy</h1>
                <p className="text-gray-600 text-lg">Last updated: November 29, 2024</p>
            </div>

            <div className="prose prose-lg max-w-none text-gray-600 space-y-8">
                <section>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 font-serif">1. Introduction</h2>
                    <p>
                        Welcome to Discovering Wellness ("we," "our," or "us"). We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about this privacy notice, or our practices with regards to your personal information, please contact us at privacy@discoveringwellness.com.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 font-serif">2. Information We Collect</h2>
                    <p>
                        We collect personal information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, when you participate in activities on the website or otherwise when you contact us.
                    </p>
                    <ul className="list-disc pl-6 mt-4 space-y-2">
                        <li>Name and Contact Data</li>
                        <li>Credentials</li>
                        <li>Payment Data</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 font-serif">3. How We Use Your Information</h2>
                    <p>
                        We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold text-gray-800 mb-4 font-serif">4. Contact Us</h2>
                    <p>
                        If you have questions or comments about this policy, you may email us at privacy@discoveringwellness.com or by post to:
                    </p>
                    <address className="not-italic mt-4 bg-gray-50 p-4 rounded-lg border border-gray-100">
                        Discovering Wellness Inc.<br />
                        123 Wellness Way<br />
                        San Francisco, CA 94110<br />
                        United States
                    </address>
                </section>
            </div>
        </div>
    );
};

export default Privacy;
