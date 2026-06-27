import React from 'react';

const Terms = () => {
    return (
        <div className="max-w-6xl mx-auto p-6 bg-white">
            {/* Header */}
            <header className="border-b pb-6 mb-8">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">BrandsZone</h1>
                <h2 className="text-xl text-gray-600">Terms and Conditions of Use</h2>
            </header>

            {/* Warning Banner */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-8">
                <div className="flex items-start">
                    <div className="flex-shrink-0">
                        <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                        </svg>
                    </div>
                    <div className="ml-3">
                        <p className="text-sm text-yellow-700">
                            <strong>IMPORTANT:</strong> By using our website/marketplace, you are deemed to agree to the terms set forth below. If you do not want to be subject to these terms, please do not use our website/marketplace.
                        </p>
                    </div>
                </div>
            </div>

            <div className="space-y-10">
                {/* General Section */}
                <section className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">1</span>
                        General
                    </h3>
                    <div className="space-y-4 text-gray-700">
                        <p>
                            Welcome to BrandsZone website - (The Unconventional Inventory Liquidation Marketplace). In the interest of continuing to build trust with our Customers/Members, Suppliers and Online Entrepreneurs we want you to understand that through use of our marketplace/website you are deemed to agree to the terms set forth below as of the date of such use.
                        </p>
                        <p>
                            BrandsZone may periodically change these terms and you should review them often.
                        </p>
                        <div className="bg-blue-50 p-4 rounded-md border border-blue-200">
                            <p className="font-medium text-blue-800">
                                WE WILL MAKE A REASONABLE EFFORT TO PROVIDE ACCURATE AND TIMELY INFORMATION WITH RESPECT TO THE PRODUCTS LISTED ON THIS WEBSITE/MARKETPLACE; HOWEVER, YOU SHOULD NOT ASSUME THAT THE INFORMATION PROVIDED HERE IS ALWAYS UP TO DATE OR THAT THIS WEBSITE CONTAINS ALL RELEVANT INFORMATION.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Information Exchange Section */}
                <section className="bg-gray-50 p-6 rounded-lg border-l-4 border-green-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="bg-green-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">2</span>
                        Information Exchange
                    </h3>
                    <div className="space-y-4 text-gray-700">
                        <p>
                            As part of your use of this website/marketplace, we may obtain certain information about you which we will hold in confidence according to these Terms of Use and our Privacy Policy; please read our Privacy Policy describing how we will and will not use information.
                        </p>
                        <p>
                            By using information you submit when you visit this website/marketplace, BrandsZone, may send you emails or other communications on various topics such as news, product additions, information on specific products, and information about our Company.
                        </p>
                        <p>
                            Please understand that information submitted to or gathered by BrandsZone via this website/marketplace, may be treated as non-confidential. You agree that all such information may be used by BrandsZone for any purpose without compensation to you.
                        </p>
                        <div className="bg-green-50 p-4 rounded-md border border-green-200">
                            <p className="font-medium text-green-800">
                                You agree to remain solely responsible for any submissions you make to BrandsZone through this website, and agree not to submit materials that are unlawful, defamatory, abusive or obscene.
                            </p>
                        </div>
                        <p>
                            You also agree that you will not submit anything to this website that will violate any right of a third party, including copyright, trademark, privacy or other personal or proprietary rights.
                        </p>
                    </div>
                </section>

                {/* Copyright and Trademarks Section */}
                <section className="bg-gray-50 p-6 rounded-lg border-l-4 border-purple-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="bg-purple-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">3</span>
                        Copyright and Trademarks
                    </h3>
                    <div className="space-y-4 text-gray-700">
                        <p>
                            BrandsZone grants you a non-exclusive, non-transferable, limited license to view this website, and to download and/or print insignificant portions of materials retrieved from this website provided:
                        </p>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>It is used only for informational, non-commercial purposes</li>
                            <li>You do not remove or obscure the copyright notice or other notices</li>
                        </ul>
                        <p>
                            Except for this grant, no part of this website may be reproduced, republished, copied, transmitted, or distributed in any form without our written consent.
                        </p>
                        <div className="bg-purple-50 p-4 rounded-md border border-purple-200">
                            <p className="font-medium text-purple-800">
                                Unless otherwise noted on this website, all right, title and interest (including all copyrights, trademarks and other intellectual property rights) in this website belongs to BrandsZone, one of its affiliates, or to another party that has licensed their material to BrandsZone.
                            </p>
                        </div>
                        <p>
                            Through use of this website, you agree to indemnify and hold BrandsZone harmless for any and all unauthorized uses you may make of any material on this website.
                        </p>
                    </div>
                </section>

                {/* Links Section */}
                <section className="bg-gray-50 p-6 rounded-lg border-l-4 border-orange-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="bg-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">4</span>
                        Links
                    </h3>
                    <div className="space-y-4 text-gray-700">
                        <p>
                            For the convenience of our Suppliers and others, BrandsZone provides, and in some instances allows others to post, links to third party websites and we want you to understand that BrandsZone does not assume any responsibility for:
                        </p>
                        <ol className="list-decimal pl-6 space-y-2">
                            <li>Content of third party websites</li>
                            <li>Technology implemented by third party websites</li>
                            <li>Privacy practices of these third party websites</li>
                        </ol>
                        <p>
                            You should review the privacy policy and terms of use for each of these websites to make sure they are acceptable to you.
                        </p>
                        <div className="bg-orange-50 p-4 rounded-md border border-orange-200">
                            <p className="font-medium text-orange-800">
                                The link to a third party website provided on this website does not imply endorsement of or responsibility for such linked website by BrandsZone and we are not responsible for any information you submit to them.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Disclaimer and Limit of Liability Section */}
                <section className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">5</span>
                        Disclaimer and Limit of Liability
                    </h3>
                    <div className="space-y-4 text-gray-700">
                        <div className="bg-red-50 p-4 rounded-md border border-red-200">
                            <p className="font-bold text-red-800 text-center mb-2">
                                THIS WEBSITE IS PROVIDED ON AN "AS IS", "AS AVAILABLE" BASIS
                            </p>
                            <p className="text-red-700">
                                BrandsZone EXPRESSLY DISCLAIMS ALL WARRANTIES, INCLUDING THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.
                            </p>
                        </div>
                        <p>
                            A COVERED PARTY (AS DEFINED BELOW) SHALL NOT BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, OR CONSEQUENTIAL DAMAGES (INCLUDING ATTORNEYS' FEES AND LOST PROFITS OR SAVINGS) TO YOU CONNECTED WITH USE OF THIS WEBSITE, INCLUDING ITS CONTENT AND REGARDLESS OF ANY NEGLIGENCE OF ANY COVERED PARTY.
                        </p>
                        <p className="font-medium">
                            "Covered Party" means BrandsZone and its Partners., its subsidiaries and affiliates, and any officer, director, employee, subcontractor, agent, successor, or assign of any of them.
                        </p>
                        <p>
                            BrandsZone does not guarantee that the functions contained on this website will be uninterrupted or error-free, that this website or its server will be free of viruses or other harmful components, or that defects will be corrected even if BrandsZone is aware of them.
                        </p>
                    </div>
                </section>

                {/* Jurisdictional Section */}
                <section className="bg-gray-50 p-6 rounded-lg border-l-4 border-indigo-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="bg-indigo-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">6</span>
                        Jurisdictional
                    </h3>
                    <div className="space-y-4 text-gray-700">
                        <p>
                            Use of this website shall be governed by and construed in accordance with the laws of the State of New Jersey, United States of America, as they apply to agreements made and solely performed in New Jersey.
                        </p>
                        <p>
                            Disputes arising based on this website or in any way related to this website shall be exclusively subject to the jurisdiction of the Federal Courts of the United States of America and/or the State Courts of New Jersey, and jurisdiction therefore shall be solely in New Jersey.
                        </p>
                        <div className="bg-indigo-50 p-4 rounded-md border border-indigo-200">
                            <p className="font-medium text-indigo-800">
                                BrandsZone makes no representation that materials in this website are appropriate or available for use in other locations. If you access this website from outside the United States, please understand that this website may contain references and/or links to products and services that are not available or are prohibited in your country.
                            </p>
                        </div>
                    </div>
                </section>

                {/* Privacy Information Sections */}
                <section className="bg-gray-50 p-6 rounded-lg border-l-4 border-teal-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="bg-teal-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">7</span>
                        Privacy Information
                    </h3>
                    <div className="space-y-6">
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">Who is BrandsZone?</h4>
                            <p className="text-gray-700">
                                BrandsZone is a FreeWorld Brand, LLC company which operates this website / marketplace. We want you to know that we take your privacy seriously. Our website Privacy Policy states what information we collect and how that information is collected, for what purposes we collect information, how that information is used, who we share it with and under what circumstances that information would be released.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-semibold text-gray-800 mb-2">What Information Do We Collect?</h4>
                            <p className="text-gray-700 mb-3">
                                We collect only the information that is necessary to provide the services offered via our website, to comply with our legal obligations, to facilitate transactions with you, and to gather information about general website traffic on our various websites.
                            </p>
                            <div className="bg-teal-50 p-4 rounded-md border border-teal-200">
                                <h5 className="font-medium text-teal-800 mb-2">Information We Collect When You Register:</h5>
                                <ul className="list-disc pl-6 text-teal-700">
                                    <li>Your name</li>
                                    <li>Your telephone number</li>
                                    <li>Your email address</li>
                                    <li>Your address (including, city, state, postal code, and country)</li>
                                    <li>Business name (if applicable)</li>
                                    <li>Number of employees (if applicable)</li>
                                    <li>VAT / tax number</li>
                                    <li>Customer information, including password</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Entire Agreement Section */}
                <section className="bg-gray-50 p-6 rounded-lg border-l-4 border-gray-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="bg-gray-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">8</span>
                        Entire Agreement
                    </h3>
                    <div className="space-y-4 text-gray-700">
                        <p>
                            These Terms of Use incorporate by reference any notices contained on this website and constitute the entire agreement with respect to your access to and use of this website.
                        </p>
                        <p>
                            If any provision of these Terms of Use is unlawful, void or unenforceable, then that provision shall be deemed severable from these Terms of Use and shall not affect the validity and enforceability of the remaining terms.
                        </p>
                    </div>
                </section>

                {/* Sales Returns / Refund Policy Section */}
                <section className="bg-gray-50 p-6 rounded-lg border-l-4 border-rose-500">
                    <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                        <span className="bg-rose-500 text-white rounded-full w-8 h-8 flex items-center justify-center mr-3">9</span>
                        Sales Returns / Refund Policy
                    </h3>
                    <div className="space-y-4 text-gray-700">
                        <div className="bg-rose-50 p-4 rounded-md border border-rose-200">
                            <p className="font-bold text-rose-800 text-center text-lg mb-2">
                                ALL SALES ARE FINAL
                            </p>
                            <p className="text-rose-700 text-center">
                                Due to the nature of the products | merchandise that is being sold within our marketplace
                            </p>
                        </div>
                        <ul className="list-disc pl-6 space-y-2">
                            <li>We currently do not provide refunds or accept returns of purchased merchandise | products.</li>
                            <li>We are not accountable for any shipping | transportation related issues.</li>
                            <li>If there are issues with the merchandise | products that are shipped, customers must notify us within <strong>seven (7) days</strong> of these issues to include incorrect merchandise.</li>
                            <li>All products listed and unlisted are <strong>SOLD AS IS | WHERE IS</strong>.</li>
                            <li>Full Payment is required <strong>PRIOR TO RELEASE OF PRODUCTS TO ANY CARRIER</strong>.</li>
                        </ul>
                    </div>
                </section>

                {/* Footer */}
                <footer className="mt-10 pt-6 border-t border-gray-300">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <div className="mb-4 md:mb-0">
                            <p className="text-gray-600 font-medium">BrandsZone</p>
                            <p className="text-gray-500 text-sm">The Unconventional Inventory Liquidation Marketplace</p>
                        </div>
                        <div className="text-center md:text-right">
                            <p className="text-gray-500 text-sm">© 2018 BrandsZone. All rights reserved.</p>
                            <p className="text-gray-500 text-sm">A FreeWorld Brand, LLC company</p>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
};

export default Terms;