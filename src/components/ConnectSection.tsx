import { ArrowUpRight, Mail } from 'lucide-react';
import { artistConfig } from '../data/artistConfig';
import { isValidConfiguredUrl } from '../utils/linkValidation';
import { SocialIcon } from './PlatformIcons';

export function ConnectSection() {
  const configuredSocials = artistConfig.socialLinks.filter((social) => {
    const kind =
      social.id === 'website' ? 'website' : social.id === 'email' ? 'email' : 'social';
    return isValidConfiguredUrl(social.url, social.id, kind);
  });

  const { bookingEmail, businessEmail, collaborationEmail, locationLabel, responseNote } =
    artistConfig.contactEmail;

  const hasCollaborationEmail = isValidConfiguredUrl(collaborationEmail, 'email', 'email');
  const primaryBusinessEmail = bookingEmail || businessEmail;
  const hasBookingEmail = isValidConfiguredUrl(primaryBusinessEmail, 'email', 'email');

  return (
    <>
      {/* Social Media Section: CONNECT WITH ME */}
      <section
        id="connect"
        className="py-20 sm:py-24 bg-[#060608] border-t border-white/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10 sm:mb-12">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
              Official Social Channels
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0] uppercase">
              Connect With Me
            </h2>
            <p className="mt-3 text-base text-[#A09C94]">
              Follow behind-the-scenes studio sessions, release announcements, and live updates.
            </p>
          </div>

          {configuredSocials.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
              {configuredSocials.map((social) => {
                const isMailto = social.url.trim().toLowerCase().startsWith('mailto:');
                return (
                  <a
                    key={social.id}
                    href={social.url.trim()}
                    target={isMailto ? undefined : '_blank'}
                    rel={isMailto ? undefined : 'noopener noreferrer'}
                    className="group min-h-[60px] rounded-xl bg-[#0E0E12] border border-white/10 hover:border-[#D4AF37]/55 px-4 py-3.5 flex items-center justify-between gap-3 transition-colors"
                  >
                    <span className="flex items-center gap-3 min-w-0">
                      <span className="text-[#D4AF37] shrink-0">
                        <SocialIcon id={social.id} className="w-5 h-5" />
                      </span>
                      <span className="text-sm font-medium text-[#F7F5F0] truncate">
                        {social.name}
                      </span>
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#A09C94] group-hover:text-[#D4AF37] transition-colors shrink-0" />
                  </a>
                );
              })}
            </div>
          ) : (
            <div className="rounded-xl bg-[#0E0E12] border border-white/10 p-6">
              <p className="text-sm text-[#A09C94]">
                Official social media links are currently{' '}
                <span className="font-mono text-[#D4AF37]">NOT CONFIGURED</span>. Add your exact
                YouTube, Instagram, Spotify, Facebook, and X profile URLs under{' '}
                <code className="font-mono text-xs text-[#F7F5F0]">socialLinks</code> in{' '}
                <code className="font-mono text-xs text-[#F7F5F0]">src/data/artistConfig.ts</code>.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Contact & Inquiries Section */}
      <section
        id="contact"
        className="py-20 sm:py-24 lg:py-28 bg-[#09090C] border-t border-white/8"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#0E0E12] border border-white/10 p-6 sm:p-10 lg:p-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#D4AF37]">
                  Management &amp; Inquiries
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F7F5F0]">
                  Bookings, Business &amp; Collaborations
                </h2>
                <p className="mt-4 text-base text-[#A09C94] leading-relaxed max-w-2xl">
                  Open to live concert bookings, brand partnerships, film &amp; sync licensing, and
                  cross-genre musical collaborations.
                </p>

                {(hasCollaborationEmail || hasBookingEmail) && (
                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    {hasCollaborationEmail && (
                      <a
                        href={`mailto:${collaborationEmail.trim()}?subject=${encodeURIComponent(
                          'Collaboration Inquiry — Jay Kumar Sablaniya'
                        )}`}
                        className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#D4AF37] text-[#060608] rounded-md hover:bg-[#E6C65A] transition-colors whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Contact For Collaboration</span>
                      </a>
                    )}

                    {hasBookingEmail && (
                      <a
                        href={`mailto:${primaryBusinessEmail.trim()}?subject=${encodeURIComponent(
                          'Booking & Business Inquiry — Jay Kumar Sablaniya'
                        )}`}
                        className="min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase bg-[#16161C] text-[#F7F5F0] border border-white/15 hover:border-[#D4AF37]/60 rounded-md transition-colors whitespace-nowrap"
                      >
                        <Mail className="w-4 h-4 text-[#D4AF37]" />
                        <span>Booking &amp; Business Inquiries</span>
                      </a>
                    )}
                  </div>
                )}

                {!hasCollaborationEmail && !hasBookingEmail && (
                  <p className="mt-6 text-sm text-[#A09C94] leading-relaxed max-w-xl">
                    {responseNote}
                  </p>
                )}
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-10 space-y-6">
                <div>
                  <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#A09C94]">
                    Artist Location
                  </p>
                  <p className="mt-1.5 text-base font-medium text-[#F7F5F0]">{locationLabel}</p>
                </div>

                {configuredSocials.length > 0 && (
                  <div>
                    <p className="text-xs font-mono tracking-[0.14em] uppercase text-[#A09C94] mb-3">
                      Direct Social Contact
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {configuredSocials.slice(0, 6).map((social) => (
                        <a
                          key={social.id}
                          href={social.url.trim()}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Contact via ${social.name}`}
                          className="w-11 h-11 rounded-lg bg-[#16161C] border border-white/10 hover:border-[#D4AF37]/60 flex items-center justify-center text-[#A09C94] hover:text-[#D4AF37] transition-colors"
                        >
                          <SocialIcon id={social.id} className="w-4 h-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
