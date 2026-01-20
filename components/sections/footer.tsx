"use client";

import Image from "next/image";
import {
  Instagram,
  Linkedin,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export function Footer() {
  return (
    <footer className='w-full'>
      {/* Privacy & Legal Section */}
      <div className='bg-gray-50 border-t-4 border-orange-500 py-12'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <h3 className='text-xs font-bold text-gray-900 uppercase tracking-wider mb-4'>
            Privacy & Legal Notice
          </h3>
          <div className='space-y-4 text-[10px] md:text-xs text-gray-500 leading-relaxed text-justify'>
            <p>
              Not all services, deliverables, or features are available in all
              formats or for all platforms. Final output quality may vary
              depending on project scope, production requirements, client
              approvals, distribution channels, and technical limitations.
              Certain formats may require compatible hardware, software, or
              third-party platforms. Availability of services is subject to
              change without notice.
            </p>
            <p>
              Project timelines, pricing, and deliverables depend on individual
              agreements, production schedules, and client requirements. Quoted
              rates apply only to the specified scope of work and may change
              based on revisions, additional services, or extended usage rights.
              All projects are subject to contract approval prior to
              commencement.
            </p>
            <p>
              Inframe Creative Production collects and uses personal information
              only as necessary to communicate with clients, manage projects,
              process inquiries, provide services, and improve our offerings.
              Information may include names, contact details, company
              information, and project-related materials voluntarily provided by
              clients or partners. We do not sell personal data to third
              parties.
            </p>
            <p>
              Client materials, media assets, and project files are handled with
              professional confidentiality. Usage rights, ownership, and
              licensing are governed by individual project agreements. Inframe
              may display completed work in portfolios, case studies, and
              promotional materials unless otherwise agreed in writing.
            </p>
            <p>
              Third-party platforms, including social media channels and
              distribution services, operate under their own privacy policies
              and terms. Inframe is not responsible for the privacy practices,
              availability, or content of external platforms.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Section */}
      <div className='bg-white py-16 md:py-24 border-t border-gray-100'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8'>
            {/* Column 1: Logo & Copyright */}
            <div className='flex flex-col items-start space-y-6'>
              <div className='relative w-32 h-10'>
                <Image
                  src='/logo.png'
                  alt='Inframe'
                  fill
                  className='object-contain object-left'
                />
              </div>
              <p className='text-sm text-gray-500 leading-relaxed max-w-xs'>
                Creating compelling visual stories that captivate and inspire.
              </p>
              <p className='text-xs text-gray-400'>
                © {new Date().getFullYear()} Inframe. All rights reserved.
              </p>
            </div>

            {/* Column 2: Navigation */}
            <div>
              <h4 className='font-semibold text-gray-900 mb-6'>Company</h4>
              <nav className='flex flex-col space-y-4'>
                <a
                  href='#our-work'
                  className='text-sm text-gray-500 hover:text-black transition-colors'>
                  Work
                </a>
                <a
                  href='#what-we-do'
                  className='text-sm text-gray-500 hover:text-black transition-colors'>
                  Services
                </a>
                <a
                  href='#team'
                  className='text-sm text-gray-500 hover:text-black transition-colors'>
                  Team
                </a>
                <a
                  href='#contact'
                  className='text-sm text-gray-500 hover:text-black transition-colors'>
                  Contact
                </a>
              </nav>
            </div>

            {/* Column 3: Contact Info */}
            <div>
              <h4 className='font-semibold text-gray-900 mb-6'>Contact</h4>
              <ul className='space-y-4'>
                <li className='flex items-start gap-3 text-sm text-gray-500'>
                  <Mail className='w-5 h-5 shrink-0 text-gray-400' />
                  <a
                    href='mailto:hello@inframe.com'
                    className='hover:text-black transition-colors'>
                    hello@inframe.com
                  </a>
                </li>
                <li className='flex items-start gap-3 text-sm text-gray-500'>
                  <Phone className='w-5 h-5 shrink-0 text-gray-400' />
                  <a
                    href='tel:+15551234567'
                    className='hover:text-black transition-colors'>
                    +2519-123-4567
                  </a>
                </li>
                <li className='flex items-start gap-3 text-sm text-gray-500'>
                  <MapPin className='w-5 h-5 shrink-0 text-gray-400' />
                  <span>Addis Ababa</span>
                </li>
              </ul>
            </div>

            {/* Column 4: Social Links */}
            <div>
              <h4 className='font-semibold text-gray-900 mb-6'>Follow Us</h4>
              <div className='flex gap-4'>
                <a
                  href='#'
                  className='w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-500 hover:bg-black hover:text-white transition-all'>
                  <Instagram className='w-5 h-5' />
                </a>
                <a
                  href='#'
                  className='w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-500 hover:bg-black hover:text-white transition-all'>
                  <Linkedin className='w-5 h-5' />
                </a>
                <a
                  href='#'
                  className='w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-500 hover:bg-black hover:text-white transition-all'>
                  <Twitter className='w-5 h-5' />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
